'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Layers3, RefreshCw, Search } from 'lucide-react';
import { Button, Container, PageHeader } from '@waynah/ui';
import { apiClient, type PlaceCategory } from '../../../lib/api/api-client';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<PlaceCategory[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadCategories = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.getCategories();
      if (!response.success || !response.data) {
        const message = typeof response.error === 'string' ? response.error : response.error?.message;
        throw new Error(message || 'تعذر تحميل التصنيفات.');
      }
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

  return (
    <Container size="xl" className="space-y-6 py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <PageHeader title="شجرة التصنيفات" subtitle="استعراض التصنيفات الفعلية من خدمة البحث، مع إظهار العلاقات الرئيسية والفرعية." />
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-500 dark:border-slate-700">عرض فقط</span>
          <Button variant="outline" size="sm" onClick={() => void loadCategories()} disabled={loading} className="gap-2">
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> تحديث
          </Button>
        </div>
      </div>

      <label className="flex min-h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 dark:border-slate-800 dark:bg-slate-950">
        <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
        <span className="sr-only">البحث في التصنيفات</span>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث باسم التصنيف أو رمزه..." className="w-full bg-transparent text-sm outline-none" />
        <span className="whitespace-nowrap text-xs text-slate-500">{loading ? 'جارٍ التحميل…' : `${filtered.length.toLocaleString('ar-YE')} تصنيف`}</span>
      </label>

      {error && <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200">{error}</div>}
      {loading && <div className="grid gap-3 md:grid-cols-2">{Array.from({ length: 4 }, (_, index) => <div key={index} className="h-24 animate-pulse rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900" />)}</div>}
      {!loading && !error && filtered.length === 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-950">
          <Layers3 className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
          <p className="mt-3 font-semibold">{query ? 'لا توجد تصنيفات مطابقة' : 'لا توجد تصنيفات مسجلة'}</p>
          <p className="mt-1 text-sm text-slate-500">{query ? 'جرّب عبارة بحث أخرى.' : 'ستظهر البيانات هنا عند توفرها من الخدمة.'}</p>
        </div>
      )}
      {!loading && !error && roots.length > 0 && (
        <div className="space-y-4">
          {roots.map((root) => {
            const children = childrenByParent.get(root.id) || [];
            return (
              <section key={root.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#1E3A8A] dark:bg-blue-950/50 dark:text-blue-200">{root.icon || <Layers3 className="h-5 w-5" aria-hidden="true" />}</span>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-bold text-slate-900 dark:text-white">{root.nameAr}</h2>
                    {root.nameEn && <p dir="ltr" className="text-xs text-slate-500">{root.nameEn}</p>}
                    <p dir="ltr" className="text-[11px] text-slate-400">{root.slug}</p>
                  </div>
                  <span className="rounded-full border border-slate-200 px-2.5 py-1 text-xs text-slate-500 dark:border-slate-700">{children.length.toLocaleString('ar-YE')} فرعي</span>
                </div>
                <div className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
                  {children.map((child) => (
                    <article key={child.id} className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-100 p-3 dark:border-slate-800">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-200">{child.icon || <Layers3 className="h-4 w-4" aria-hidden="true" />}</span>
                      <div className="min-w-0"><p className="truncate text-sm font-semibold">{child.nameAr}</p>{child.nameEn && <p dir="ltr" className="truncate text-xs text-slate-500">{child.nameEn}</p>}<p dir="ltr" className="truncate text-[11px] text-slate-400">{child.slug}</p></div>
                    </article>
                  ))}
                  {children.length === 0 && <p className="text-sm text-slate-500">لا توجد تصنيفات فرعية مطابقة.</p>}
                </div>
              </section>
            );
          })}
        </div>
      )}
      {!loading && !error && <p className="text-xs text-slate-500">هذه الصفحة للاستعراض فقط. لم تُفعّل عمليات الإنشاء أو التعديل أو الحذف؛ لأنها تحتاج إلى صلاحيات ومسارات إدارة مستقلة وسجل تدقيق.</p>}
    </Container>
  );
}
