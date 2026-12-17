import React from 'react';
import Link from 'next/link';
import { Container, Button } from '@waynah/ui';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { Compass, Search, MapPinned, Tags, ShieldCheck, ArrowLeft } from 'lucide-react';

const entryPoints = [
  {
    href: '/search',
    title: 'ابحث عن مكان',
    description: 'استخدم البحث المكاني للوصول إلى الأماكن المسجلة، مع إمكانية التصفية حسب التصنيف والموقع.',
    icon: Search,
  },
  {
    href: '/places',
    title: 'دليل الأماكن',
    description: 'تصفح السجلات المتاحة في قاعدة بيانات المنصة، وراجع حالة كل سجل قبل الاعتماد عليه.',
    icon: MapPinned,
  },
  {
    href: '/categories',
    title: 'التصنيفات',
    description: 'استكشف التصنيفات التي توفرها الخدمة حالياً وانتقل منها إلى نتائج البحث.',
    icon: Tags,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header />
      <main className="flex-1">
        <Container size="xl" className="space-y-12 py-10 sm:py-16">
          <section className="relative overflow-hidden rounded-3xl border border-blue-900/10 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-12">
            <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />
            <div className="relative grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
              <div className="space-y-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
                  <Compass className="h-4 w-4" />
                  وينه؟ — دليلك الموثوق أينما كنت في اليمن
                </span>
                <div className="space-y-3">
                  <h1 className="max-w-3xl text-3xl font-black leading-tight tracking-tight text-[#0F2958] dark:text-white sm:text-5xl">
                    اكتشف الأماكن، وافهم بياناتها قبل أن تنطلق
                  </h1>
                  <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
                    منصة مكانية تساعدك على البحث عن الأماكن والخدمات المحلية واستعراض المعلومات المتاحة عنها. نعرض حالة السجل بوضوح، ولا نعتبر البيانات المكتشفة توثيقاً ميدانياً.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link href="/search">
                    <Button size="lg" className="gap-2">
                      <Search className="h-4 w-4" />
                      ابدأ البحث
                    </Button>
                  </Link>
                  <Link href="/map">
                    <Button size="lg" variant="outline" className="gap-2">
                      <MapPinned className="h-4 w-4" />
                      افتح الخريطة
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800/70">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-900 text-white">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h2 className="text-lg font-extrabold text-[#0F2958] dark:text-white">وضوح حالة البيانات</h2>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  قد تتضمن النتائج سجلات مكتشفة أو بيانات توضيحية غير موثقة. راجع شارة الحالة وتفاصيل المكان، ولا تفترض توفر موقع جغرافي إذا لم تُعرض إحداثياته.
                </p>
                <Link href="/places" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-amber-700 hover:text-amber-800 dark:text-amber-300">
                  استعرض الدليل <ArrowLeft className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>

          <section className="space-y-5">
            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-[#0F2958] dark:text-white">كيف تبدأ؟</h2>
              <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">اختر نقطة الدخول المناسبة، وستحصل على البيانات التي توفرها خدمات وينه الحالية.</p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {entryPoints.map(({ href, title, description, icon: Icon }) => (
                <Link key={href} href={href} className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-amber-500/60 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-900/10 text-[#1E3A8A] dark:bg-blue-400/10 dark:text-blue-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-extrabold">{title}</h3>
                  <p className="mt-2 min-h-14 text-sm leading-7 text-slate-600 dark:text-slate-400">{description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-amber-700 dark:text-amber-300">
                    انتقل الآن <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <section className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#0F2958] p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-xl font-extrabold">هل تريد حفظ الأماكن ومتابعة طلباتك؟</h2>
              <p className="mt-2 text-sm leading-7 text-blue-100">تتوفر أدوات الحساب بعد تسجيل الدخول، وفق الصلاحيات والخدمات المفعّلة لحسابك.</p>
            </div>
            <Link href="/login">
              <Button variant="outline" className="border-white/40 bg-white text-[#0F2958] hover:bg-blue-50">تسجيل الدخول</Button>
            </Link>
          </section>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
