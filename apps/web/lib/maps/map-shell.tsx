'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { cn, Button } from '@waynah/ui';
import { GeoPoint, MapMarkerData, MapRouteData, filterValidMarkers, isValidCoordinate } from './map-types';
import { PlacePreview } from '../../components/maps/PlacePreview';
import { MapControls } from '../../components/maps/MapControls';

export interface MapShellProps {
  center?: GeoPoint;
  zoom?: number;
  markers?: MapMarkerData[];
  selectedMarkerId?: string | null;
  onMarkerSelect?: (marker: MapMarkerData | null) => void;
  onLocationFound?: (coords: GeoPoint) => void;
  onRadiusChange?: (radiusMeters: number) => void;
  className?: string;
  height?: string;
  showControls?: boolean;
  boundaryGeoJson?: any;
  /** Optional route geometry from an existing trusted contract; never synthesized. */
  routes?: MapRouteData[];
}

const HAJJAH_CENTER: GeoPoint = { latitude: 15.695, longitude: 43.5975 };
const LOW_BANDWIDTH_EVENT = 'waynah:low-bandwidth-change';

function distanceMeters(from: GeoPoint, to: GeoPoint): number {
  const rad = (degrees: number) => (degrees * Math.PI) / 180;
  const dLat = rad(to.latitude - from.latitude);
  const dLng = rad(to.longitude - from.longitude);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(from.latitude)) * Math.cos(rad(to.latitude)) * Math.sin(dLng / 2) ** 2;
  return 6371000 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export const MapShell: React.FC<MapShellProps> = ({
  center = HAJJAH_CENTER, zoom = 12, markers = [], selectedMarkerId = null,
  onMarkerSelect, onLocationFound, onRadiusChange, className, height = 'h-[450px]',
  showControls = true, boundaryGeoJson = null, routes = [],
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const leafletRef = useRef<any>(null);
  const tileLayerRef = useRef<any>(null);
  const markerGroupRef = useRef<any>(null);
  const boundaryLayerRef = useRef<any>(null);
  const routesLayerRef = useRef<any>(null);
  const radiusLayerRef = useRef<any>(null);
  const userMarkerRef = useRef<any>(null);

  const [activeMarker, setActiveMarker] = useState<MapMarkerData | null>(null);
  const [ready, setReady] = useState(false);
  const [locating, setLocating] = useState(false);
  const [locationNotice, setLocationNotice] = useState<string | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);
  const [tileError, setTileError] = useState<string | null>(null);
  const [mapStyle, setMapStyle] = useState<'streets' | 'satellite'>('streets');
  const [radiusKm, setRadiusKm] = useState<10 | 25 | 60>(10);
  const [lowBandwidth, setLowBandwidth] = useState(false);
  // The Hajjah pilot center is a viewport fallback, never the user's current location.
  const [userLocation, setUserLocation] = useState<GeoPoint | null>(null);

  const validMarkers = filterValidMarkers(markers);

  useEffect(() => {
    setLowBandwidth(localStorage.getItem('waynah_low_bandwidth') === 'true');
    const handlePreference = (event: Event) => {
      const detail = (event as CustomEvent<{ enabled?: boolean }>).detail;
      setLowBandwidth(Boolean(detail?.enabled));
    };
    window.addEventListener(LOW_BANDWIDTH_EVENT, handlePreference);
    return () => window.removeEventListener(LOW_BANDWIDTH_EVENT, handlePreference);
  }, []);

  useEffect(() => {
    if (!selectedMarkerId) {
      setActiveMarker(null);
      return;
    }
    const selected = validMarkers.find((marker) => marker.id === selectedMarkerId);
    if (!selected) {
      setActiveMarker(null);
      return;
    }
    setActiveMarker(userLocation
      ? { ...selected, distance_meters: distanceMeters(userLocation, selected) }
      : selected);
    if (mapRef.current) {
      mapRef.current.flyTo([selected.latitude, selected.longitude], Math.max(mapRef.current.getZoom(), 14), { duration: 0.8 });
    }
  }, [selectedMarkerId, markers, userLocation]);

  useEffect(() => {
    let mounted = true;
    const initialize = async () => {
      if (!containerRef.current || mapRef.current) return;
      try {
        const L = (await import('leaflet')).default;
        if (!mounted || !containerRef.current) return;
        leafletRef.current = L;
        const safeCenter = isValidCoordinate(center.latitude, center.longitude) ? center : HAJJAH_CENTER;
        const map = L.map(containerRef.current, { center: [safeCenter.latitude, safeCenter.longitude], zoom, zoomControl: false });
        L.control.attribution({ position: 'bottomleft', prefix: false }).addTo(map);
        mapRef.current = map;
        markerGroupRef.current = L.layerGroup().addTo(map);
        setReady(true);
      } catch (error) {
        console.error('Failed to initialize Leaflet map:', error);
        if (mounted) setMapError('تعذر تحميل محرك الخريطة المكانية');
      }
    };
    void initialize();
    return () => {
      mounted = false;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    if (!ready || !L || !map) return;
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
      tileLayerRef.current = null;
    }
    setTileError(null);
    if (lowBandwidth) return;

    const tileUrl = mapStyle === 'satellite'
      ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
      : 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';
    const imageryAttribution = 'Powered by Esri. Sources: Esri, DigitalGlobe, GeoEye, i-cubed, USDA FSA, USGS, AEX, Getmapping, Aerogrid, IGN, IGP, swisstopo, and the GIS User Community.';
    const streetsAttribution = 'Powered by Esri. Sources: Esri, DeLorme, HERE, USGS, Intermap, iPC, NRCAN, Esri Japan, METI, Esri China (Hong Kong), Esri (Thailand), MapmyIndia, and TomTom.';

    const tileLayer = L.tileLayer(tileUrl, {
      maxZoom: 19,
      attribution: mapStyle === 'satellite' ? imageryAttribution : streetsAttribution,
    });
    tileLayer.on('tileerror', () => {
      setTileError('تعذر تحميل بعض بلاطات الخريطة من مزود الخرائط. يمكنك إعادة المحاولة أو متابعة النتائج من القائمة.');
    });
    tileLayer.on('load', () => setTileError(null));
    tileLayerRef.current = tileLayer.addTo(map);
  }, [ready, mapStyle, lowBandwidth]);

  const updateMarkers = useCallback(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    const group = markerGroupRef.current;
    if (!L || !map || !group) return;
    group.clearLayers();
    validMarkers.forEach((place) => {
      const selected = activeMarker?.id === place.id;
      const marker = L.circleMarker([place.latitude, place.longitude], {
        radius: selected ? 9 : 7,
        color: selected ? '#B45309' : '#172E6E',
        weight: 2,
        fillColor: selected ? '#D97706' : '#1E3A8A',
        fillOpacity: 0.95,
      });
      marker.bindTooltip(place.nameAr, { direction: 'top', offset: [0, -8] });
      marker.on('click', () => {
        const enriched = userLocation
          ? { ...place, distance_meters: distanceMeters(userLocation, place) }
          : place;
        setActiveMarker(enriched);
        onMarkerSelect?.(enriched);
        map.flyTo([place.latitude, place.longitude], Math.max(map.getZoom(), 14), { duration: 0.7 });
      });
      group.addLayer(marker);
    });
  }, [validMarkers, activeMarker, onMarkerSelect, userLocation]);

  useEffect(() => {
    if (ready) updateMarkers();
  }, [ready, updateMarkers]);

  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    if (!ready || !L || !map) return;
    if (boundaryLayerRef.current) map.removeLayer(boundaryLayerRef.current);
    boundaryLayerRef.current = null;
    if (boundaryGeoJson) {
      try {
        boundaryLayerRef.current = L.geoJSON(boundaryGeoJson, {
          style: { color: '#1E3A8A', weight: 2, fillColor: '#93C5FD', fillOpacity: 0.12 },
        }).addTo(map);
      } catch (error) {
        console.warn('Unable to render boundary GeoJSON:', error);
      }
    }
  }, [ready, boundaryGeoJson]);

  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    if (!ready || !L || !map) return;
    if (radiusLayerRef.current) {
      map.removeLayer(radiusLayerRef.current);
      radiusLayerRef.current = null;
    }
    // Draw a location radius only after browser geolocation explicitly succeeds.
    if (!userLocation) return;
    radiusLayerRef.current = L.circle([userLocation.latitude, userLocation.longitude], {
      radius: radiusKm * 1000, color: '#1E3A8A', weight: 1.5, dashArray: '5 7',
      fillColor: '#93C5FD', fillOpacity: 0.06,
    }).addTo(map);
  }, [ready, userLocation, radiusKm]);

  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    if (!ready || !L || !map) return;
    if (routesLayerRef.current) {
      map.removeLayer(routesLayerRef.current);
      routesLayerRef.current = null;
    }
    const routeLayers = routes.flatMap((route) => {
      const points = (route.coordinates || [])
        .filter((point) => isValidCoordinate(point?.latitude, point?.longitude))
        .map((point) => [point.latitude, point.longitude] as [number, number]);
      if (points.length < 2) return [];
      const line = L.polyline(points, {
        color: route.color || '#D97706',
        weight: 4,
        opacity: 0.88,
        lineCap: 'round',
        lineJoin: 'round',
      });
      if (route.label) line.bindTooltip(route.label, { sticky: true });
      return [line];
    });
    if (routeLayers.length) {
      routesLayerRef.current = L.featureGroup(routeLayers).addTo(map);
    }
  }, [ready, routes]);

  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationNotice('المتصفح لا يدعم تحديد الموقع؛ لم نغيّر موقع البحث الحالي.');
      return;
    }
    setLocationNotice(null);
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = { latitude: position.coords.latitude, longitude: position.coords.longitude };
        setLocating(false);
        if (!isValidCoordinate(coords.latitude, coords.longitude)) {
          setLocationNotice('أعاد المتصفح إحداثيات غير صالحة؛ لم نغيّر مركز الخريطة.');
          return;
        }
        setLocationNotice(null);
        setUserLocation(coords);
        onLocationFound?.(coords);
        const L = leafletRef.current;
        const map = mapRef.current;
        if (L && map) {
          if (userMarkerRef.current) map.removeLayer(userMarkerRef.current);
          userMarkerRef.current = L.circleMarker([coords.latitude, coords.longitude], {
            radius: 8, color: '#FFFFFF', weight: 3, fillColor: '#1E3A8A', fillOpacity: 1,
          }).addTo(map);
          map.flyTo([coords.latitude, coords.longitude], 14, { duration: 1 });
        }
      },
      (error: GeolocationPositionError) => {
        setLocating(false);
        const message = error.code === 1
          ? 'لم يُسمح بالوصول إلى موقعك. يمكنك منح الإذن والمحاولة مجدداً.'
          : error.code === 2
            ? 'تعذر على الجهاز تحديد الموقع حالياً. أبقينا مركز الخريطة دون تغيير.'
            : 'انتهت مهلة تحديد الموقع. أبقينا مركز الخريطة دون تغيير؛ حاول مجدداً.';
        setLocationNotice(message);
      },
      { timeout: 10000, enableHighAccuracy: false, maximumAge: 60000 },
    );
  };

  const handleFitBounds = () => {
    const L = leafletRef.current;
    const map = mapRef.current;
    if (!L || !map || validMarkers.length === 0) return;
    map.fitBounds(L.latLngBounds(validMarkers.map((marker) => [marker.latitude, marker.longitude])), { padding: [40, 40], maxZoom: 15 });
  };

  const closePreview = () => {
    setActiveMarker(null);
    onMarkerSelect?.(null);
  };

  return (
    <div className={cn('relative w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 overflow-hidden shadow-sm', height, className)}>
      <div ref={containerRef} className="w-full h-full z-0" />
      {lowBandwidth && <div className="absolute inset-0 z-10 pointer-events-none flex items-start justify-center p-3"><div className="rounded-xl border border-navy/20 bg-white/95 dark:bg-slate-900/95 px-3 py-2 text-xs text-slate-700 dark:text-slate-200 shadow">وضع الاتصال الضعيف: أوقفت بلاطات الخريطة لتوفير البيانات</div></div>}
      {tileError && !lowBandwidth && <div role="status" className="absolute bottom-3 left-3 right-3 z-20 rounded-xl border border-amber-300 bg-white/95 dark:bg-slate-900/95 px-3 py-2 text-xs text-amber-800 dark:text-amber-200 shadow">{tileError} <button type="button" onClick={() => window.location.reload()} className="font-bold underline">إعادة المحاولة</button></div>}
      {locationNotice && <div role="status" className="absolute bottom-3 left-3 right-3 z-20 rounded-xl border border-amber-300 bg-white/95 dark:bg-slate-900/95 px-3 py-2 text-xs text-amber-800 dark:text-amber-200 shadow">{locationNotice}</div>}
      {mapError && <div className="absolute inset-0 bg-slate-900/85 z-30 flex items-center justify-center p-6 text-center text-white"><div className="space-y-3"><p className="font-bold text-amber-300">{mapError}</p><Button variant="outline" size="sm" onClick={() => window.location.reload()}>إعادة التحميل</Button></div></div>}
      {showControls && ready && <MapControls
        onZoomIn={() => mapRef.current?.zoomIn()}
        onZoomOut={() => mapRef.current?.zoomOut()}
        onCurrentLocation={handleCurrentLocation}
        onFitBounds={handleFitBounds}
        onMapStyleChange={setMapStyle}
        mapStyle={mapStyle}
        onRadiusChange={(radius) => { setRadiusKm(radius); onRadiusChange?.(radius * 1000); }}
        radiusKm={radiusKm}
        isLocating={locating}
        hasMarkers={validMarkers.length > 0}
        className="absolute top-4 left-4"
      />}
      {ready && <div className="absolute top-4 right-4 z-10 bg-white/95 dark:bg-slate-800/95 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 shadow-md">{validMarkers.length} موقعاً بإحداثيات صالحة</div>}
      {activeMarker && <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 z-20 flex justify-center md:block"><PlacePreview place={activeMarker} onClose={closePreview} /></div>}
    </div>
  );
};
