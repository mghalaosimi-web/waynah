'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { apiClient, type PlaceSearchResult } from '../../../lib/api/api-client';
import { Button, Container, PageHeader } from '@waynah/ui';
import { Download, RefreshCw, Search, History, MapPin, ChevronLeft } from 'lucide-react';

const PAGE_SIZE = 50;
type StatusFilter = 'ALL' | 'VERIFIED' | 'PENDING' | 'UNVERIFIED' | 'REJECTED' | 'discovered';

function safeCsv(value: unknown): string {
  let text = value == null ? '' : String(value);
  // Prevent spreadsheet formula execution when opening exported data.
  if (/^[\\s]*[=+@\\-]/.test(text)) text = "'" + text;
  return '"' + text.replace(/"/g, '""') + '"';
}

function downloadCsv(rows: PlaceSearchResult[]) {
  const columns: Array<[string, (row: PlaceSearchResult) => unknown]> = [
    ['id', r => r.id], ['name_ar', r => r.nameAr], ['name_en', r => r.nameEn],
    ['category', r => r.categoryNameAr || r.category?.nameAr],
    ['governorate', r => r.governorateNameAr || r.district?.governorate?.nameAr],
    ['district', r => r.districtNameAr || r.district?.nameAr],
    ['address', r => r.address], ['phone', r => r.phoneNumber],
    ['verification_status', r => r.verificationStatus],
    ['latitude', r => r.latitude ?? r.location?.latitude],
    ['longitude', r => r.longitude ?? r.location?.longitude],
  ];
  const csv = [columns.map(([name]) => safeCsv(name)).join(','), ...rows.map(row => columns.map(([, get]) => safeCsv(get(row))).join(','))].join('\\r\\n');
  const blob = new Blob(['\\uFEFF', csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'waynah-admin-place-search.csv';
  anchor.click();
  URL.revokeObjectURL(url);
}

export default function AdminPlacesPage() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<StatusFilter>('ALL');
  const [rows, setRows] = useState<PlaceSearchResult[]>([]);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  const load = useCallback(async (nextOffset = 0) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.searchPlaces({ query: query.trim() || undefined, limit: PAGE_SIZE, offset: nextOffset });
      if (!response.success || !response.data) {
        const message = typeof response.error === 'string' ? response.error : response.error?.message;
        throw new Error(message || 'تعذر تحميل نتائج البحث من API.');
      }
      const received = response.data;
      setRows(current => nextOffset === 0 ? received : [...current, ...received]);
      setOffset(nextOffset);
      setHasMore(received.length === PAGE_SIZE);
      setSearched(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'حدث خطأ غير متوقع أثناء البحث.');
      if (nextOffset === 0) setRows([]);
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => { void load(0); }, [load]);

  const filtered = useMemo(() => {
    if (status === 'ALL') return rows;
    return rows.filter(row => String(row.verificationStatus || '').toUpperCase() === status.toUpperCase());
  }, [rows, status]);

  return (
    <Container size="xl" className="py-8 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageHeader title="دليل الأماكن" subtitle="بحث مباشر عبر واجهة البحث الحالية، مع تصفية حالة التوثيق وتصدير النتائج المحمّلة." />
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => void load(0)} disabled={loading} className="gap-2">
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> تحديث
          </Button>
          <Button variant="outline" onClick={() => downloadCsv(filtered)} disabled={!filtered.length} className="gap-2">
            <Download className="h-4 w-4" /> تصدير CSV ({filtered.length})
          </Button>
        </div>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <form onSubmit={event => { event.preventDefault(); void load(0); }} className="flex flex-col gap-3 md:flex-row">
          <label className="flex flex-1 items-center gap-2 rounded-xl border border-slate-300 px-3 dark:border-slate-700">
            <Search className="h-4 w-4 text-slate-500" />
            <input value={query} onChange={event => setQuery(event.target.value)} placeholder="ابحث باسم المكان..." className="min-h-11 w-full bg-transparent text-sm outline-none" />
          </label>
          <select value={status} onChange={event => setStatus(event.target.value as StatusFilter)} className="min-h-11 rounded-xl border border-slate-300 bg-transparent px-3 text-sm dark:border-slate-700">
            <option value="ALL">كل الحالات</option>
            <option value="VERIFIED">موثق</option>
            <option value="PENDING">قيد المراجعة</option>
            <option value="UNVERIFIED">غير موثق</option>
            <option value="REJECTED">مرفوض</option>
            <option value="discovered">أرشيف مكتشف</option>
          </select>
          <Button type="submit" disabled={loading} className="gap-2"><Search className="h-4 w-4" /> بحث</Button>
        </form>
        <p className="mt-3 text-xs text-slate-500">يعرض هذا الدليل نتائج نقطة البحث العامة الحالية؛ التصفية بحسب الحالة تتم محلياً ضمن النتائج المحمّلة فقط. لا يتم تعديل حالة أي سجل من هذه الصفحة.</p>
      </section>

      {error && <div role="alert" className="rounded-xl border border-rose-300 bg-rose-50 p-3 text-sm text-rose-800 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200">{error}</div>}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <h2 className="font-bold">نتائج الأماكن</h2>
          <span className="text-xs text-slate-500">{filtered.length} نتيجة ظاهرة من {rows.length} نتيجة محمّلة</span>
        </div>
        {loading && !rows.length ? <p className="p-8 text-center text-sm text-slate-500">جارٍ تحميل النتائج…</p> : null}
        {!loading && searched && !filtered.length ? <p className="p-8 text-center text-sm text-slate-500">لا توجد نتائج مطابقة ضمن البيانات المحمّلة.</p> : null}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-right text-sm">
            <thead className="bg-slate-50 text-xs text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
              <tr><th className="px-4 py-3">المكان</th><th className="px-4 py-3">التصنيف</th><th className="px-4 py-3">المحافظة / المديرية</th><th className="px-4 py-3">الحالة</th><th className="px-4 py-3">الإحداثيات</th><th className="px-4 py-3">السجل</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map(place => {
                const lat = place.latitude ?? place.location?.latitude;
                const lng = place.longitude ?? place.location?.longitude;
                const rawStatus = place.verificationStatus || 'غير محدد';
                return <tr key={place.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                  <td className="px-4 py-3"><div className="font-semibold">{place.nameAr}</div><div className="text-xs text-slate-500" dir="ltr">{place.nameEn || place.id}</div></td>
                  <td className="px-4 py-3">{place.categoryNameAr || place.category?.nameAr || '—'}</td>
                  <td className="px-4 py-3">{place.governorateNameAr || place.district?.governorate?.nameAr || '—'} / {place.districtNameAr || place.district?.nameAr || '—'}</td>
                  <td className="px-4 py-3"><span className="rounded-full border border-slate-200 px-2 py-1 text-xs dark:border-slate-700">{rawStatus}</span></td>
                  <td className="px-4 py-3 text-xs tabular-nums" dir="ltr">{lat != null && lng != null ? `${lat.toFixed(5)}, ${lng.toFixed(5)}` : 'غير متاحة'}</td>
                  <td className="px-4 py-3"><Link href={`/admin/places/${encodeURIComponent(place.id)}`} className="inline-flex items-center gap-1 text-blue-700 hover:underline dark:text-blue-300"><History className="h-3.5 w-3.5" /> التاريخ <ChevronLeft className="h-3.5 w-3.5" /></Link></td>
                </tr>;
              })}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 dark:border-slate-800">
          <span className="inline-flex items-center gap-1 text-xs text-slate-500"><MapPin className="h-3.5 w-3.5" /> تحميل تدريجي بحد أقصى {PAGE_SIZE} سجل لكل طلب</span>
          <Button variant="outline" disabled={!hasMore || loading} onClick={() => void load(offset + PAGE_SIZE)}>تحميل المزيد</Button>
        </div>
      </section>
    </Container>
  );
}
