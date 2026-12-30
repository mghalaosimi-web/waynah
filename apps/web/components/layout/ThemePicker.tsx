'use client';

import React, { useEffect, useState } from 'react';

export type ThemeMode = 'light' | 'dark';
export type ThemeAccent = 'teal' | 'ocean' | 'indigo' | 'emerald' | 'rose' | 'amber' | 'navy';
export interface ThemeOption { id: 'navy' | 'amber'; nameAr: string; colorHex: string; }
export const THEME_OPTIONS: ThemeOption[] = [
  { id: 'navy', nameAr: 'كحلي WAYNAH', colorHex: '#1E3A8A' },
  { id: 'amber', nameAr: 'كهرماني WAYNAH', colorHex: '#D97706' },
];
const LOW_BANDWIDTH_EVENT = 'waynah:low-bandwidth-change';

export const ThemePicker: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<ThemeMode>('light');
  const [accent, setAccent] = useState<'navy' | 'amber'>('navy');
  const [lowBandwidth, setLowBandwidth] = useState(false);
  const [direction, setDirection] = useState<'rtl' | 'ltr'>('rtl');

  useEffect(() => {
    const savedMode = localStorage.getItem('waynah_theme_mode') === 'dark' ? 'dark' : 'light';
    const savedAccent = localStorage.getItem('waynah_theme_accent') === 'amber' ? 'amber' : 'navy';
    const savedDirection = localStorage.getItem('waynah_direction') === 'ltr' ? 'ltr' : 'rtl';
    const savedLowBandwidth = localStorage.getItem('waynah_low_bandwidth') === 'true';
    setMode(savedMode);
    setAccent(savedAccent);
    setDirection(savedDirection);
    setLowBandwidth(savedLowBandwidth);
    document.documentElement.setAttribute('data-theme', savedMode);
    document.documentElement.setAttribute('data-theme-accent', savedAccent);
    document.documentElement.dir = savedDirection;
    document.documentElement.lang = savedDirection === 'rtl' ? 'ar' : 'en';
    window.dispatchEvent(new CustomEvent(LOW_BANDWIDTH_EVENT, { detail: { enabled: savedLowBandwidth } }));
  }, []);

  const changeMode = (next: ThemeMode) => {
    setMode(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('waynah_theme_mode', next);
  };

  const changeAccent = (next: 'navy' | 'amber') => {
    setAccent(next);
    document.documentElement.setAttribute('data-theme-accent', next);
    localStorage.setItem('waynah_theme_accent', next);
  };

  const changeLowBandwidth = (enabled: boolean) => {
    setLowBandwidth(enabled);
    localStorage.setItem('waynah_low_bandwidth', String(enabled));
    window.dispatchEvent(new CustomEvent(LOW_BANDWIDTH_EVENT, { detail: { enabled } }));
  };

  const changeDirection = (next: 'rtl' | 'ltr') => {
    setDirection(next);
    document.documentElement.dir = next;
    document.documentElement.lang = next === 'rtl' ? 'ar' : 'en';
    localStorage.setItem('waynah_direction', next);
  };

  return (
    <div className="relative inline-block text-right">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="إعدادات العرض" className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-sm">
        <span className="w-3 h-3 rounded-full bg-navy" />
        <span className="hidden sm:inline">العرض</span>
        <span aria-hidden="true">⌄</span>
      </button>
      {open && (
        <>
          <button type="button" className="fixed inset-0 z-40 cursor-default" onClick={() => setOpen(false)} aria-label="إغلاق إعدادات العرض" />
          <div className="absolute left-0 mt-2 w-72 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl z-50 p-4 space-y-4">
            <h3 className="text-xs font-bold border-b border-slate-100 dark:border-slate-700 pb-2">إعدادات العرض</h3>
            <section className="space-y-2">
              <p className="text-[11px] font-semibold text-slate-500">المظهر</p>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => changeMode('light')} aria-pressed={mode === 'light'} className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-bold">فاتح</button>
                <button type="button" onClick={() => changeMode('dark')} aria-pressed={mode === 'dark'} className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-bold">داكن</button>
              </div>
            </section>
            <section className="space-y-2">
              <p className="text-[11px] font-semibold text-slate-500">لون التأكيد</p>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => changeAccent('navy')} aria-pressed={accent === 'navy'} className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-bold">كحلي</button>
                <button type="button" onClick={() => changeAccent('amber')} aria-pressed={accent === 'amber'} className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-bold">كهرماني</button>
              </div>
            </section>
            <section className="space-y-2">
              <p className="text-[11px] font-semibold text-slate-500">اتجاه العرض — لا يترجم النصوص تلقائياً</p>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => changeDirection('rtl')} aria-pressed={direction === 'rtl'} className="rounded-lg border border-slate-200 dark:border-slate-700 px-2 py-2 text-xs font-bold">العربية · RTL</button>
                <button type="button" onClick={() => changeDirection('ltr')} aria-pressed={direction === 'ltr'} className="rounded-lg border border-slate-200 dark:border-slate-700 px-2 py-2 text-xs font-bold">English · LTR</button>
              </div>
            </section>
            <label className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 dark:bg-slate-900 p-3 cursor-pointer">
              <span><span className="block text-xs font-bold">وضع الاتصال الضعيف</span><span className="block text-[10px] text-slate-500">إيقاف بلاطات الخرائط لتوفير البيانات</span></span>
              <input type="checkbox" checked={lowBandwidth} onChange={(event) => changeLowBandwidth(event.target.checked)} className="h-4 w-4 accent-[#1E3A8A]" />
            </label>
          </div>
        </>
      )}
    </div>
  );
};
