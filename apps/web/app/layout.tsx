import React from 'react';
import { Cairo, Inter } from 'next/font/google';
import '../styles/globals.css';
import { AuthProvider } from '../lib/auth/auth-context';

const cairo = Cairo({ subsets: ['arabic', 'latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-cairo', display: 'swap' });
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-inter', display: 'swap' });

export const metadata = {
  title: 'وينه؟ — WAYNAH Discovery Engine',
  description: 'وينه؟ — منصة يمنية للاكتشاف الجغرافي والمعلومات المحلية، البداية من محافظة حجة',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`rtl ${cairo.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 antialiased font-sans">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
