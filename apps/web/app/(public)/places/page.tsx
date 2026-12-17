'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Container,
  PageHeader,
  Button,
  Skeleton,
  EmptyState,
  ErrorState,
} from '@waynah/ui';
import { Header } from '../../../components/layout/Header';
import { Footer } from '../../../components/layout/Footer';
import { PlaceCard } from '../../../components/domain/PlaceCard';
import { apiClient, type PlaceSearchResult } from '../../../lib/api/api-client';

const PAGE_LIMIT = 30;

function getErrorMessage(error: unknown): string {
  if (typeof error === 'string') return error;
  if (error && typeof error === 'object' && 'message' in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === 'string' && message.trim()) return message;
  }
  return 'تعذر تحميل دليل الأماكن من الخدمة حالياً.';
}

export default function PlacesPage() {
  const [places, setPlaces] = useState<PlaceSearchResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPlaces = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.searchPlaces({ limit: PAGE_LIMIT });
      if (response.success && response.data) {
        setPlaces(response.data);
      } else {
        setError(getErrorMessage(response.error));
      }
    } catch (cause) {
      setError(getErrorMessage(cause));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadPlaces();
  }, [loadPlaces]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header />
      <main className="flex-1">
        <Container size="xl" className="space-y-6 py-8">
          <PageHeader
            title="دليل الأماكن في اليمن"
            subtitle="استعرض الأماكن المسجلة في قاعدة بيانات وينه. حالة كل سجل معروضة كما وردت من الخدمة دون ترقية تلقائية لحالة التوثيق."
          />

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm text-slate-600 dark:text-slate-300" aria-live="polite">
              {loading ? 'جارٍ تحميل الأماكن…' : error ? 'تعذر تحديث الدليل' : `عدد النتائج المعروضة: ${places.length}`}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={() => void loadPlaces()} disabled={loading}>
                تحديث الدليل
              </Button>
              <Link href="/search">
                <Button size="sm">بحث وتصفية</Button>
              </Link>
            </div>
          </div>

          {loading && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }, (_, index) => (
                <div key={index} className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <Skeleton variant="text" className="h-6 w-3/4" />
                  <Skeleton variant="text" className="h-4 w-1/2" />
                  <Skeleton variant="rectangular" className="h-20 rounded-lg" />
                </div>
              ))}
            </div>
          )}

          {!loading && error && (
            <ErrorState title="تعذر تحميل دليل الأماكن" message={error} onRetry={() => void loadPlaces()} />
          )}

          {!loading && !error && places.length > 0 && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {places.map((place) => (
                <PlaceCard
                  key={place.id}
                  id={place.id}
                  nameAr={place.nameAr}
                  nameEn={place.nameEn}
                  categoryNameAr={place.categoryNameAr || place.category?.nameAr || 'تصنيف غير محدد'}
                  districtNameAr={place.districtNameAr || place.district?.nameAr || place.governorateNameAr}
                  address={place.address}
                  distanceMeters={place.distance_meters}
                  confidenceScore={place.confidenceScore}
                  status={place.verificationStatus || 'PENDING'}
                />
              ))}
            </div>
          )}

          {!loading && !error && places.length === 0 && (
            <EmptyState
              title="لا توجد أماكن متاحة للعرض حالياً"
              description="لم تُرجع الخدمة أي سجلات لهذا الطلب. يمكنك تجربة البحث أو العودة لاحقاً."
              action={<Link href="/search"><Button variant="outline" size="sm">فتح البحث</Button></Link>}
            />
          )}
        </Container>
      </main>
      <Footer />
    </div>
  );
}
