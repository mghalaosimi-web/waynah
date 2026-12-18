'use client';

import React, { useEffect, useState } from 'react';
import { AlertCircle, LoaderCircle, MapPinned } from 'lucide-react';
import { apiClient } from '../../lib/api/api-client';
import { MapShell } from '../../lib/maps/map-shell';
import { isValidCoordinate, type MapMarkerData } from '../../lib/maps/map-types';

type Props = { isAr: boolean };

export default function CommandCenterMap({ isAr }: Props) {
  const [markers, setMarkers] = useState<MapMarkerData[]>([]);
  const [recordCount, setRecordCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMarkerId, setSelectedMarkerId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await apiClient.searchPlaces({ limit: 100 });
        if (!active) return;
        if (!response.success || !response.data) {
          const message = typeof response.error === 'string'
            ? response.error
            : response.error?.message;
          setError(message || (isAr ? 'تعذر تحميل الأماكن من الخدمة العامة.' : 'Unable to load places from the public API.'));
          setMarkers([]);
          setRecordCount(0);
          return;
        }
        setRecordCount(response.data.length);
        const valid = response.data
          .filter((place) => isValidCoordinate(place.latitude, place.longitude))
          .map((place): MapMarkerData => ({
            id: place.id,
            latitude: place.latitude as number,
            longitude: place.longitude as number,
            nameAr: place.nameAr,
            nameEn: place.nameEn,
            categoryNameAr: place.categoryNameAr,
            districtNameAr: place.districtNameAr,
            address: place.address,
            confidenceScore: place.confidenceScore,
            verificationStatus: place.verificationStatus,
          }));
        setMarkers(valid);
      } catch (cause) {
        if (!active) return;
        setError(cause instanceof Error ? cause.message : (isAr ? 'حدث خطأ أثناء تحميل بيانات الخريطة.' : 'An error occurred while loading map data.'));
        setMarkers([]);
        setRecordCount(0);
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => { active = false; };
  }, [isAr]);

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 p-4 dark:border-slate-800">
        <div>
          <h2 className="flex items-center gap-2 text-sm font-black text-[#0F2958] dark:text-white">
            <MapPinned className="h-4 w-4 text-[#D97706]" />
            {isAr ? 'الخريطة التشغيلية — بيانات API' : 'Operational Map — API Data'}
          </h2>
          <p className="mt-1 text-[10px] text-slate-500">
            {isAr
              ? 'تعرض الخريطة السجلات العامة التي تملك إحداثيات صالحة فقط.'
              : 'The map displays only public records with valid coordinates.'}
          </p>
        </div>
        <div className="rounded-full bg-blue-50 px-3 py-1.5 text-[10px] font-bold text-[#1E3A8A] dark:bg-blue-500/10 dark:text-blue-200">
          {isAr ? `${markers.length} موقعاً على الخريطة` : `${markers.length} mapped places`}
        </div>
      </div>
      {loading && (
        <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-2 text-[10px] text-slate-500 dark:border-slate-800">
          <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
          {isAr ? 'جارٍ جلب بيانات الأماكن العامة...' : 'Loading public place data...'}
        </div>
      )}
      {error && (
        <div role="status" className="flex items-start gap-2 border-b border-amber-200 bg-amber-50 px-4 py-3 text-[10px] leading-5 text-amber-900 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-100">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
      <MapShell
        center={{ latitude: 15.695, longitude: 43.5975 }}
        zoom={10}
        markers={markers}
        selectedMarkerId={selectedMarkerId}
        onMarkerSelect={(marker) => setSelectedMarkerId(marker?.id ?? null)}
        height="h-[360px]"
        showControls
      />
      {!loading && !error && markers.length === 0 && (
        <p className="border-t border-slate-100 px-4 py-3 text-[10px] leading-5 text-slate-500 dark:border-slate-800">
          {isAr
            ? `لم يُعثر على مواقع ذات إحداثيات صالحة ضمن ${recordCount} سجلاً أعادتها الخدمة. سجلات الأرشيف الأربعون ذات الإحداثيات null لا تُرسم على الخريطة.`
            : `No coordinate-qualified places were found among ${recordCount} API records. The 40 archive records with null coordinates are intentionally excluded.`}
        </p>
      )}
      {!loading && markers.length > 0 && (
        <p className="border-t border-slate-100 px-4 py-2 text-[10px] text-slate-500 dark:border-slate-800">
          {isAr ? 'مصدر العلامات: نتائج API العامة، بعد فحص صلاحية WGS84.' : 'Marker source: public API results after WGS84 coordinate validation.'}
        </p>
      )}
    </section>
  );
}
