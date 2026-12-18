'use client';

import React, { useState, useEffect, useCallback, useRef, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  Container,
  PageHeader,
  Button,
  Badge,
  Skeleton,
  EmptyState,
  ErrorState,
} from '@waynah/ui';
import { Header } from '../../../components/layout/Header';
import { Footer } from '../../../components/layout/Footer';
import { SearchBar, LocationCoords } from '../../../components/domain/SearchBar';
import { PlaceCard } from '../../../components/domain/PlaceCard';
import { UncertaintyNotice } from '../../../components/domain/UncertaintyNotice';
import { SearchFilters } from '../../../components/filters/SearchFilters';
import { MapShell } from '../../../lib/maps/map-shell';
import { GeoPoint, MapMarkerData, isValidCoordinate } from '../../../lib/maps/map-types';
import { apiClient, type PlaceSearchResult, type PlaceCategory } from '../../../lib/api/api-client';

function MapPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // URL parameters
  const initialQuery = searchParams.get('q') || searchParams.get('query') || '';
  const initialCategory = searchParams.get('categoryId') || undefined;
  const initialPlaceId = searchParams.get('placeId') || undefined;
  const latStr = searchParams.get('lat');
  const lngStr = searchParams.get('lng');

  const parsedLat = latStr === null ? null : Number(latStr);
  const parsedLng = lngStr === null ? null : Number(lngStr);
  const hasValidUrlLocation = latStr !== null && lngStr !== null && latStr.trim() !== '' && lngStr.trim() !== '' && isValidCoordinate(parsedLat, parsedLng);
  const initialLat = hasValidUrlLocation ? parsedLat! : 15.6950;
  const initialLng = hasValidUrlLocation ? parsedLng! : 43.5975;

  // Search & Filter state
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(initialCategory);
  const [location, setLocation] = useState<LocationCoords | null>(
    hasValidUrlLocation ? { lat: initialLat, lng: initialLng } : null
  );
  const [radiusMeters, setRadiusMeters] = useState<number>(10000);
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(initialPlaceId || null);

  // View mode toggle on mobile (Map vs List) & Low Bandwidth map disable toggle
  const [mobileView, setMobileView] = useState<'map' | 'list'>('map');
  const [showFilters, setShowFilters] = useState(false);
  const [isMapDisabled, setIsMapDisabled] = useState(false);

  useEffect(() => {
    setIsMapDisabled(localStorage.getItem('waynah_low_bandwidth') === 'true');
    const syncPreference = (event: Event) => {
      const detail = (event as CustomEvent<{ enabled?: boolean }>).detail;
      setIsMapDisabled(Boolean(detail?.enabled));
    };
    window.addEventListener('waynah:low-bandwidth-change', syncPreference);
    return () => window.removeEventListener('waynah:low-bandwidth-change', syncPreference);
  }, []);

  const changeLowBandwidth = (enabled: boolean) => {
    setIsMapDisabled(enabled);
    localStorage.setItem('waynah_low_bandwidth', String(enabled));
    window.dispatchEvent(new CustomEvent('waynah:low-bandwidth-change', { detail: { enabled } }));
  };

  // Data states
  const [places, setPlaces] = useState<PlaceSearchResult[]>([]);
  const [categories, setCategories] = useState<PlaceCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const latestSearchId = useRef(0);

  useEffect(() => {
    let mounted = true;
    async function loadCategories() {
      try {
        const res = await apiClient.getCategories();
        if (mounted && res.success && res.data) setCategories(res.data);
      } catch (cause) {
        console.warn('Unable to load map categories:', cause);
      }
    }
    void loadCategories();
    return () => { mounted = false; };
  }, []);

  // Fetch search places without allowing stale requests to overwrite newer results.
  const performSearch = useCallback(
    async (
      searchQuery: string,
      catId?: string,
      coords?: LocationCoords | null,
      radius: number = radiusMeters
    ) => {
      const requestId = ++latestSearchId.current;
      setLoading(true);
      setError(null);

      const params: {
        query?: string;
        lat?: number;
        lng?: number;
        radiusMeters?: number;
        categoryId?: string;
        limit?: number;
      } = {
        limit: 30,
      };

      if (searchQuery.trim()) params.query = searchQuery.trim();
      if (catId) params.categoryId = catId;
      if (coords) {
        params.lat = coords.lat;
        params.lng = coords.lng;
        params.radiusMeters = radius;
      }

      try {
        const res = await apiClient.searchPlaces(params);
        if (requestId !== latestSearchId.current) return;
        if (res.success && res.data) {
          setPlaces(res.data);
        } else {
          const message = typeof res.error === 'string' ? res.error : res.error?.message;
          setError(message || 'تعذر جلب الأماكن الجغرافية من الخدمة حالياً.');
        }
      } catch (cause) {
        if (requestId !== latestSearchId.current) return;
        const message = cause instanceof Error ? cause.message : 'تعذر الاتصال بخدمة الأماكن حالياً.';
        setError(message);
      } finally {
        if (requestId === latestSearchId.current) setLoading(false);
      }
    },
    [radiusMeters]
  );

  useEffect(() => {
    void performSearch(initialQuery, initialCategory, location, radiusMeters);
  }, [initialQuery, initialCategory]);

  // Convert PlaceSearchResult array to MapMarkerData array.
  const mapMarkers: MapMarkerData[] = places
    .filter((place) => place.latitude !== null && place.longitude !== null && place.latitude !== undefined && place.longitude !== undefined)
    .map((place) => ({
      id: place.id,
      latitude: place.latitude!,
      longitude: place.longitude!,
      nameAr: place.nameAr,
      nameEn: place.nameEn,
      categoryNameAr: place.categoryNameAr,
      districtNameAr: place.districtNameAr || place.governorateNameAr,
      address: place.address,
      confidenceScore: place.confidenceScore,
      verificationStatus: place.verificationStatus,
      distance_meters: place.distance_meters,
    }));

  // Handlers
  const handleSearchSubmit = (newQuery: string) => {
    setQuery(newQuery);
    const urlParams = new URLSearchParams();
    if (newQuery) urlParams.set('q', newQuery);
    if (selectedCategory) urlParams.set('categoryId', selectedCategory);

    router.push(`/map?${urlParams.toString()}`);
    void performSearch(newQuery, selectedCategory, location, radiusMeters);
  };

  const handleCategoryChange = (catId?: string) => {
    setSelectedCategory(catId);
    const urlParams = new URLSearchParams();
    if (query) urlParams.set('q', query);
    if (catId) urlParams.set('categoryId', catId);

    router.push(`/map?${urlParams.toString()}`);
    void performSearch(query, catId, location, radiusMeters);
  };

  const handleLocationToggle = (coords: LocationCoords | null) => {
    setLocation(coords);
    void performSearch(query, selectedCategory, coords, radiusMeters);
  };

  const handleRadiusChange = (radius: number) => {
    setRadiusMeters(radius);
    void performSearch(query, selectedCategory, location, radius);
  };

  const handleMapRadiusChange = (radius: number) => {
    setRadiusMeters(radius);
    // The pilot center is a search fallback, not an assertion about the user's location.
    const origin = location || { lat: initialLat, lng: initialLng };
    void performSearch(query, selectedCategory, origin, radius);
  };

  const handlePlaceSelect = (placeId: string) => {
    setSelectedPlaceId(placeId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <Header />

      <main className="flex-1 flex flex-col">
        <Container size="xl" className="py-6 space-y-4 flex-1 flex flex-col">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <PageHeader
              title="الخريطة المكانية التفاعلية"
              subtitle="استكشاف الأماكن والخدمات الجغرافية وتتبع المواقع بدقة عالية"
              badge={
                <Badge variant="gold" className="font-mono">
                  {mapMarkers.length} مكان بإحداثيات متاحة
                </Badge>
              }
              className="mb-0 pb-0 border-b-0"
            />

            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => changeLowBandwidth(!isMapDisabled)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                  isMapDisabled
                    ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border-amber-300'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100'
                }`}
              >
                {isMapDisabled ? 'النمط النصي الخفيف مفعّل' : 'نمط الاتصال الخفيف (بدون خريطة)'}
              </button>

              <div className="flex md:hidden items-center justify-center p-1 bg-slate-200 dark:bg-slate-800 rounded-xl">
                <button
                  type="button"
                  onClick={() => setMobileView('map')}
                  className={`flex-1 py-1.5 px-4 text-xs font-bold rounded-lg transition-colors ${
                    mobileView === 'map'
                      ? 'bg-white dark:bg-slate-900 text-primary-600 dark:text-primary-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  الخريطة
                </button>
                <button
                  type="button"
                  onClick={() => setMobileView('list')}
                  className={`flex-1 py-1.5 px-4 text-xs font-bold rounded-lg transition-colors ${
                    mobileView === 'list'
                      ? 'bg-white dark:bg-slate-900 text-primary-600 dark:text-primary-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  القائمة ({places.length})
                </button>
              </div>
            </div>
          </div>

          <SearchBar
            onSearch={handleSearchSubmit}
            onLocationToggle={handleLocationToggle}
            isLoading={loading}
            initialValue={query}
            activeLocation={location}
          />

          {places.some((place) => place.latitude == null || place.longitude == null) && (
            <UncertaintyNotice type="UNSATISFIED" message="بعض سجلات الأرشيف لا تمتلك إحداثيات مؤكدة بعد؛ ستظل متاحة في القائمة ولن نعرضها كنقاط جغرافية تخمينية." />
          )}

          <div className="flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-1.5 font-bold text-primary-600 dark:text-primary-400 hover:underline"
              aria-expanded={showFilters}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m-6 8a2 2 0 100-4m0 4a2 2 0 010-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 010-4m0 4v2m0-6V4" />
              </svg>
              <span>{showFilters ? 'إخفاء خيارات الفلترة' : 'تخصيص الفلترة والنطاق'}</span>
            </button>
          </div>

          {showFilters && (
            <SearchFilters
              categories={categories}
              selectedCategory={selectedCategory}
              radiusMeters={radiusMeters}
              hasLocation={Boolean(location)}
              onCategoryChange={handleCategoryChange}
              onRadiusChange={handleRadiusChange}
              onResetFilters={() => handleCategoryChange(undefined)}
            />
          )}

          {isMapDisabled && (
            <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 rounded-2xl text-xs text-amber-900 dark:text-amber-200 flex items-center justify-between">
              <div>
                <span className="font-bold block text-sm mb-0.5">نمط الاستكشاف النصي الخفيف</span>
                <p>تم إيقاف بلاطات الخريطة لتوفير البيانات. الاستكشاف والتصفح وتفاصيل الأماكن تعمل عبر القائمة.</p>
              </div>
              <button
                type="button"
                onClick={() => changeLowBandwidth(false)}
                className="px-3 py-1.5 rounded-lg bg-amber-200 dark:bg-amber-800 font-bold hover:opacity-90"
              >
                تفعيل الخريطة
              </button>
            </div>
          )}

          {!loading && error && (
            <ErrorState
              title="تعذر تحميل الأماكن"
              message={error}
              onRetry={() => void performSearch(query, selectedCategory, location, radiusMeters)}
            />
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-[500px] pt-2">
            <div className={`${isMapDisabled ? 'lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4' : 'lg:col-span-1 space-y-4 overflow-y-auto max-h-[600px] pr-1 scrollbar-thin'} ${mobileView === 'map' && !isMapDisabled ? 'hidden lg:block' : 'block'}`}>
              {!isMapDisabled && (
                <div className="flex items-center justify-between text-xs font-bold text-slate-500 pb-1 border-b border-slate-200 dark:border-slate-800">
                  <span>نتائج التصفح المكاني ({places.length})</span>
                  {selectedPlaceId && (
                    <button type="button" onClick={() => setSelectedPlaceId(null)} className="text-primary-600 hover:underline">
                      إلغاء التحديد
                    </button>
                  )}
                </div>
              )}

              {loading && (
                <div className="space-y-3">
                  {[1, 2, 3, 4].map((index) => (
                    <div key={index} className="p-4 border border-slate-200 dark:border-slate-800 rounded-xl space-y-2 bg-white dark:bg-slate-900">
                      <Skeleton variant="text" className="h-5 w-3/4" />
                      <Skeleton variant="text" className="h-4 w-1/2" />
                    </div>
                  ))}
                </div>
              )}

              {!loading && !error && places.length > 0 && (
                <div className="space-y-3">
                  {places.map((place) => {
                    const isSelected = selectedPlaceId === place.id;
                    return (
                      <div
                        key={place.id}
                        onClick={() => handlePlaceSelect(place.id)}
                        className={`cursor-pointer transition-all ${
                          isSelected ? 'ring-2 ring-amber-500 rounded-2xl shadow-md' : ''
                        }`}
                      >
                        <PlaceCard
                          id={place.id}
                          nameAr={place.nameAr}
                          nameEn={place.nameEn}
                          categoryNameAr={place.categoryNameAr || 'مكان محلي'}
                          districtNameAr={place.districtNameAr || place.governorateNameAr}
                          address={place.address}
                          distanceMeters={place.distance_meters}
                          confidenceScore={place.confidenceScore}
                          status={place.verificationStatus || 'UNSPECIFIED'}
                          onViewDetails={() => handlePlaceSelect(place.id)}
                        />
                      </div>
                    );
                  })}
                </div>
              )}

              {!loading && !error && places.length === 0 && (
                <EmptyState
                  title="لا توجد أماكن مطابقة على الخريطة"
                  description="جرّب تغيير عبارة البحث أو توسيع نطاق الفلترة الجغرافية"
                />
              )}
            </div>

            {!isMapDisabled && (
              <div className={`lg:col-span-2 relative ${mobileView === 'list' ? 'hidden lg:block' : 'block'}`}>
                <MapShell
                  center={{ latitude: initialLat, longitude: initialLng }}
                  zoom={12}
                  markers={mapMarkers}
                  selectedMarkerId={selectedPlaceId}
                  onMarkerSelect={(marker) => setSelectedPlaceId(marker ? marker.id : null)}
                  onLocationFound={(coords) => setLocation({ lat: coords.latitude, lng: coords.longitude })}
                  onRadiusChange={handleMapRadiusChange}
                  height="h-[550px] lg:h-[650px]"
                />
              </div>
            )}
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}

export default function MapPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs">جارٍ تحميل الخريطة المكانية...</div>}>
      <MapPageContent />
    </Suspense>
  );
}
