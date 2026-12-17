'use client';

import React from 'react';

export interface MapControlsProps {
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onCurrentLocation?: () => void;
  onFitBounds?: () => void;
  onMapStyleChange?: (style: 'streets' | 'satellite') => void;
  mapStyle?: 'streets' | 'satellite';
  onRadiusChange?: (radiusKm: 10 | 25 | 60) => void;
  radiusKm?: 10 | 25 | 60;
  isLocating?: boolean;
  hasMarkers?: boolean;
  className?: string;
}

export const MapControls: React.FC<MapControlsProps> = ({
  onZoomIn, onZoomOut, onCurrentLocation, onFitBounds,
  onMapStyleChange, mapStyle = 'streets', onRadiusChange, radiusKm = 10,
  isLocating = false, hasMarkers = false, className = '',
}) => (
  <div className={`flex flex-col gap-2 z-20 ${className}`}>
    <div className="flex flex-col bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg overflow-hidden">
      <button type="button" onClick={onZoomIn} className="p-2.5 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 border-b border-slate-200 dark:border-slate-700" title="تكبير الخريطة" aria-label="تكبير">＋</button>
      <button type="button" onClick={onZoomOut} className="p-2.5 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700" title="تصغير الخريطة" aria-label="تصغير">−</button>
    </div>
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-lg p-1 flex flex-col gap-1">
      <button type="button" onClick={() => onMapStyleChange?.('streets')} aria-pressed={mapStyle === 'streets'} className={`rounded-lg px-2.5 py-2 text-[11px] font-bold ${mapStyle === 'streets' ? 'bg-navy text-white' : 'text-slate-600 dark:text-slate-300'}`}>الشوارع</button>
      <button type="button" onClick={() => onMapStyleChange?.('satellite')} aria-pressed={mapStyle === 'satellite'} className={`rounded-lg px-2.5 py-2 text-[11px] font-bold ${mapStyle === 'satellite' ? 'bg-navy text-white' : 'text-slate-600 dark:text-slate-300'}`}>الأقمار</button>
    </div>
    <label className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-lg p-2 text-[10px] font-bold text-slate-600 dark:text-slate-300">
      نطاق البحث
      <select value={radiusKm} onChange={(event) => onRadiusChange?.(Number(event.target.value) as 10 | 25 | 60)} className="mt-1 w-full bg-transparent text-xs text-slate-900 dark:text-white outline-none">
        <option value={10}>10 كم</option><option value={25}>25 كم</option><option value={60}>60 كم</option>
      </select>
    </label>
    <button type="button" onClick={onCurrentLocation} disabled={isLocating} className="p-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-navy dark:text-blue-300 rounded-xl shadow-lg disabled:opacity-50" title="تحديد موقعي الحالي" aria-label="موقعي الحالي">{isLocating ? '…' : '◎'}</button>
    {hasMarkers && <button type="button" onClick={onFitBounds} className="p-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-navy dark:text-blue-300 rounded-xl shadow-lg" title="عرض جميع النتائج" aria-label="احتواء النتائج">⛶</button>}
  </div>
);
