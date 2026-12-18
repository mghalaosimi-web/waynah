import React from 'react';
import '../styles/globals.css';
import { AuthProvider } from '../lib/auth/auth-context';

export const metadata = {
  title: 'WAYNAH — وَيْنَه؟ | دليلك الموثوق أينما كنت في اليمن',
  description: 'وَيْنَه؟ WAYNAH — دليلك الموثوق أينما كنت في اليمن. استكشف الأماكن والخدمات المحلية مع إظهار مصدر البيانات وحالة التحقق.',
  manifest: '/waynah-original/manifest.webmanifest',
  icons: {
    icon: '/waynah-original/icon-192.png',
    apple: '/waynah-original/icon-192.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className="rtl">
      <body className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 antialiased font-sans">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
