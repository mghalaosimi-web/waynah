import React from 'react';
import Link from 'next/link';
import { Container } from '@waynah/ui';
import { WaynahLogo } from '../../components/shared/WaynahLogo';
import { ThemePicker } from '../../components/layout/ThemePicker';

const adminNavItems = [
  { href: '/admin', label: 'نظرة عامة' },
  { href: '/admin/places', label: 'الأماكن' },
  { href: '/admin/categories', label: 'التصنيفات' },
  { href: '/admin/verifications', label: 'التوثيق' },
  { href: '/admin/conflicts', label: 'التعارضات' },
  { href: '/admin/geography', label: 'الجغرافيا' },
  { href: '/admin/analytics', label: 'التحليلات' },
  { href: '/admin/streets', label: 'الطرق' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md">
        <Container size="xl" className="py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Link href="/admin">
                <WaynahLogo size="sm" showBadge={false} />
              </Link>
              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                الإدارة
              </span>
            </div>

            <div className="flex items-center gap-2">
              <ThemePicker />
              <Link
                href="/"
                className="rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                الواجهة الرئيسية
              </Link>
            </div>
          </div>

          <nav
            aria-label="تنقل الإدارة"
            className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-bold"
          >
            {adminNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="shrink-0 rounded-lg px-3 py-1.5 text-slate-600 dark:text-slate-300 hover:bg-[#0F2958]/10 hover:text-[#0F2958] dark:hover:bg-amber-500/10 dark:hover:text-amber-300 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </Container>
      </header>

      <main className="flex-1">
        <Container size="xl" className="py-6">
          {children}
        </Container>
      </main>
    </div>
  );
}
