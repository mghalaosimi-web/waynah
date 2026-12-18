'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Layers3, Pencil, Plus, RefreshCw, Search, Trash2, X } from 'lucide-react';
import { Container, PageHeader } from '@waynah/ui';
import { apiClient, type PlaceCategory } from '../../../lib/api/api-client';

type CategoryDraft = {
  nameAr: string;
  nameEn: string;
  slug: string;
  icon: string;
  parentId: string;
};

const emptyDraft: CategoryDraft = { nameAr: '', nameEn: '', slug: '', icon: '', parentId: '' };

function getErrorMessage(response: { error?: string | { message?: string } }) {
  return typeof response.error === 'string' ? response.error : response.error?.message || 'تعذر تنفيذ العملية.';
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<PlaceCategory[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<CategoryDraft>(emptyDraft);

  const loadCategories = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.getCategories();
      if (!response.success || !response.data) throw new Error(getErrorMessage(response));
      setCategories(response.data);
    } catch (cause) {
      setCategories([]);
      setError(cause instanceof Error ? cause.message : 'تعذر الاتصال بخدمة التصنيفات.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void loadCategories(); }, [loadCategories]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase('ar');
    if (!normalized) return categories;
    return categories.filter((category) =>
      [category.nameAr, category.nameEn || '', category.slug]
        .some((value) => value.toLocaleLowerCase('ar').includes(normalized))
    );
  }, [categories, query]);

  const filteredIds = useMemo(() => new Set(filtered.map((category) => category.id)), [filtered]);
  const childrenByParent = useMemo(() => {
    const grouped = new Map<string, PlaceCategory[]>();
    for (const category of filtered) {
      if (!category.parentId || !filteredIds.has(category.parentId)) continue;
      const children = grouped.get(category.parentId) || [];
      children.push(category);
      grouped.set(category.parentId, children);
    }
    return grouped;
  }, [filtered, filteredIds]);
  const roots = filtered.filter((category) => !category.parentId || !filteredIds.has(category.parentId));

  const openCreate = () => {
    setEditingId(null);
    setDraft(emptyDraft);
    setNotice(null);
    setError(null);
    setFormOpen(true);
  };

  const openEdit = (category: PlaceCategory) => {
    setEditingId(category.id);
    setDraft({
      nameAr: category.nameAr,
      nameEn: category.nameEn || '',
      slug: category.slug,
      icon: category.icon || '',
      parentId: category.parentId || '',
    });
    setNotice(null);
    setError(null);
    setFormOpen(true);
  };

  const saveCategory = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setNotice(null);
    const payload = {
      nameAr: draft.nameAr.trim(),
      nameEn: draft.nameEn.trim() || null,
      slug: draft.slug.trim().toLowerCase(),
      icon: draft.icon.trim() || null,
      parentId: draft.parentId || null,
    };
    try {
      const response = editingId
        ? await apiClient.updateAdminCategory(editingId, payload)
        : await apiClient.createAdminCategory(payload);
      if (!response.success || !response.data) throw new Error(getErrorMessage(response));
      setFormOpen(false);
      setEditingId(null);
      setDraft(emptyDraft);
      setNotice(editingId ? 'تم تحديث التصنيف وتسجيل العملية في سجل التدقيق.' : 'تم إنشاء التصنيف وتسجيل العملية في سجل التدقيق.');
      await loadCategories();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'تعذر حفظ التصنيف.');
    } finally {
      setSaving(false);
    }
  };

  const removeCategory = async (category: PlaceCategory) => {
    const confirmed = window.confirm(`هل تريد حذف التصنيف «${category.nameAr}»؟ لن يسمح النظام بحذف تصنيف مرتبط بأي بيانات أو تصنيفات فرعية.`);
    if (!confirmed) return;
    setDeletingId(category.id);
    setError(null);
    setNotice(null);
    try {
      const response = await apiClient.deleteAdminCategory(category.id);
      if (!response.success || !response.data?.deleted) throw new Error(getErrorMessage(response));
      setNotice('تم حذف التصنيف غير المستخدم وتسجيل العملية في سجل التدقيق.');
      await loadCategories();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'تعذر حذف التصنيف.');
    } finally {
      setDeletingId(null);
    }
  };

  const CategoryActions = ({ category }: { category: PlaceCategory }) => (
    <div className="flex shrink-0 items-center gap-1">
      <button type="button" onClick={() => openEdit(category)} className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800" aria-label={`تعديل ${category.nameAr}`}>
        <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> تعديل
      </button>
      <button type="button" onClick={() => void removeCategory(category)} disabled={deletingId === category.id} className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-rose-200 px-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 disabled:opacity-50 dark:border-rose-900 dark:text-rose-300 dark:hover:bg-rose-950/40" aria-label={`حذف ${category.nameAr}`}>
        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> {deletingId === category.id ? 'جارٍ الحذف' : 'حذف'}
      </button>
    </div>
  );

  return (
    <Container size="xl" className="space-y-6 py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <PageHeader title="إدارة التصنيفات" subtitle="إدارة شجرة التصنيفات الفعلية مع حماية العلاقات وسجل تدقيق للعمليات." />
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-500 dark:border-slate-700">صلاحيات إدارية</span>
          <button type="button" onClick={() => void loadCategories()} disabled={loading} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:hover:bg-slate-800">
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> تحديث
          </button>
          <button type="button" onClick={openCreate} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#1E3A8A] px-4 text-sm font-semibold text-white hover:bg-blue-900">
            <Plus className="h-4 w-4" /> تصنيف جديد
          </button>
        </div>
      </div>

      {notice && <div role="status" className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-sm text-blue-900 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-100">{notice}</div>}
      {error && <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200">{error}</div>}

      {formOpen && (
        <form onSubmit={saveCategory} className="space-y-4 rounded-2xl border border-blue-200 bg-white p-4 shadow-sm dark:border-blue-900 dark:bg-slate-950">
          <div className="flex items-center justify-between gap-3">
            <div><h2 className="font-bold">{editingId ? 'تعديل التصنيف' : 'إنشاء تصنيف'}</h2><p className="text-xs text-slate-500">تُحفظ التغييرات عبر API إداري محمي وتُسجل في سجل التدقيق.</p></div>
            <button type="button" onClick={() => setFormOpen(false)} className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="إغلاق النموذج"><X className="h-4 w-4" /></button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <label className="space-y-1 text-sm"><span className="font-medium">الاسم بالعربية *</span><input required maxLength={120} value={draft.nameAr} onChange={(e) => setDraft({ ...draft, nameAr: e.target.value })} className="min-h-11 w-full rounded-lg border border-slate-300 bg-transparent px-3 dark:border-slate-700" /></label>
            <label className="space-y-1 text-sm"><span className="font-medium">الاسم بالإنجليزية</span><input maxLength={120} value={draft.nameEn} onChange={(e) => setDraft({ ...draft, nameEn: e.target.value })} dir="ltr" className="min-h-11 w-full rounded-lg border border-slate-300 bg-transparent px-3 dark:border-slate-700" /></label>
            <label className="space-y-1 text-sm"><span className="font-medium">Slug *</span><input required minLength={2} maxLength={100} pattern="[a-z0-9]+(-[a-z0-9]+)*" value={draft.slug} onChange={(e) => setDraft({ ...draft, slug: e.target.value.toLowerCase() })} dir="ltr" className="min-h-11 w-full rounded-lg border border-slate-300 bg-transparent px-3 dark:border-slate-700" /></label>
            <label className="space-y-1 text-sm"><span className="font-medium">الأيقونة (اختياري)</span><input maxLength={64} value={draft.icon} onChange={(e) => setDraft({ ...draft, icon: e.target.value })} className="min-h-11 w-full rounded-lg border border-slate-300 bg-transparent px-3 dark:border-slate-700" /></label>
            <label className="space-y-1 text-sm sm:col-span-2"><span className="font-medium">التصنيف الأب</span><select value={draft.parentId} onChange={(e) => setDraft({ ...draft, parentId: e.target.value })} className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 dark:border-slate-700 dark:bg-slate-900"><option value="">تصنيف رئيسي</option>{categories.filter((item) => item.id !== editingId).map((item) => <option key={item.id} value={item.id}>{item.nameAr} — {item.slug}</option>)}</select></label>
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            <button type="button" onClick={() => setFormOpen(false)} className="min-h-10 rounded-lg border border-slate-300 px-4 text-sm font-semibold dark:border-slate-700">إلغاء</button>
            <button type="submit" disabled={saving} className="min-h-10 rounded-lg bg-[#1E3A8A] px-5 text-sm font-semibold text-white disabled:opacity-50">{saving ? 'جارٍ الحفظ…' : editingId ? 'حفظ التعديلات' : 'إنشاء التصنيف'}</button>
          </div>
        </form>
      )}

      <label className="flex min-h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 dark:border-slate-800 dark:bg-slate-950">
        <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
        <span className="sr-only">البحث في التصنيفات</span>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث باسم التصنيف أو رمزه..." className="w-full bg-transparent text-sm outline-none" />
        <span className="whitespace-nowrap text-xs text-slate-500">{loading ? 'جارٍ التحميل…' : `${filtered.length.toLocaleString('ar-YE')} تصنيف`}</span>
      </label>

      {loading && <div className="grid gap-3 md:grid-cols-2">{Array.from({ length: 4 }, (_, index) => <div key={index} className="h-24 animate-pulse rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900" />)}</div>}
      {!loading && !error && filtered.length === 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-950">
          <Layers3 className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
          <p className="mt-3 font-semibold">{query ? 'لا توجد تصنيفات مطابقة' : 'لا توجد تصنيفات مسجلة'}</p>
          <p className="mt-1 text-sm text-slate-500">{query ? 'جرّب عبارة بحث أخرى.' : 'يمكنك إنشاء أول تصنيف من زر «تصنيف جديد».'}</p>
        </div>
      )}
      {!loading && !error && roots.length > 0 && (
        <div className="space-y-4">
          {roots.map((root) => {
            const children = childrenByParent.get(root.id) || [];
            return (
              <section key={root.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
                <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#1E3A8A] dark:bg-blue-950/50 dark:text-blue-200">{root.icon || <Layers3 className="h-5 w-5" aria-hidden="true" />}</span>
                  <div className="min-w-0 flex-1"><h2 className="font-bold text-slate-900 dark:text-white">{root.nameAr}</h2>{root.nameEn && <p dir="ltr" className="text-xs text-slate-500">{root.nameEn}</p>}<p dir="ltr" className="text-[11px] text-slate-400">{root.slug}</p></div>
                  <span className="rounded-full border border-slate-200 px-2.5 py-1 text-xs text-slate-500 dark:border-slate-700">{children.length.toLocaleString('ar-YE')} فرعي</span>
                  <CategoryActions category={root} />
                </div>
                <div className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
                  {children.map((child) => (
                    <article key={child.id} className="flex min-w-0 flex-wrap items-center gap-3 rounded-xl border border-slate-100 p-3 dark:border-slate-800">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-200">{child.icon || <Layers3 className="h-4 w-4" aria-hidden="true" />}</span>
                      <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{child.nameAr}</p>{child.nameEn && <p dir="ltr" className="truncate text-xs text-slate-500">{child.nameEn}</p>}<p dir="ltr" className="truncate text-[11px] text-slate-400">{child.slug}</p></div>
                      <CategoryActions category={child} />
                    </article>
                  ))}
                  {children.length === 0 && <p className="text-sm text-slate-500">لا توجد تصنيفات فرعية مطابقة.</p>}
                </div>
              </section>
            );
          })}
        </div>
      )}
      {!loading && <p className="text-xs text-slate-500">الحذف متاح فقط للتصنيف الطرفي غير المستخدم. يمنع الخادم حذف أي تصنيف مرتبط بأماكن أو منتجات أو خدمات أو تصنيفات فرعية، ويُسجل كل إجراء إداري.</p>}
    </Container>
  );
}
