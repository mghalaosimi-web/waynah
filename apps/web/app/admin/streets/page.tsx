import { AlertTriangle, Database, MapPinned, Route } from 'lucide-react';
import { Container, PageHeader } from '@waynah/ui';

const requirements = [
  { title: 'نموذج بيانات الطرق', description: 'لا يوجد حتى الآن كيان طريق مستقل معتمد في مخطط البيانات الحالي.', icon: Database },
  { title: 'مصدر جغرافي موثوق', description: 'يلزم توثيق المصدر والترخيص وتاريخ الاستخراج ونطاق التغطية قبل الاستيراد.', icon: MapPinned },
  { title: 'التوجيه والمسارات', description: 'لا تُعرض أزمنة وصول أو مسارات على أنها موثوقة قبل اختبار شبكة الطرق ميدانياً.', icon: Route },
];

export default function AdminStreetsPage() {
  return (
    <Container size="xl" className="space-y-6 py-8">
      <PageHeader title="شبكة الشوارع والطرق" subtitle="متطلبات اعتماد بيانات الطرق قبل تفعيل إدارتها داخل WAYNAH." />
      <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-900 dark:bg-amber-950/20">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-300" aria-hidden="true" />
          <div><p className="font-bold text-amber-900 dark:text-amber-100">إدارة شبكة الطرق غير مفعّلة</p><p className="mt-1 text-sm leading-7 text-amber-800 dark:text-amber-200">لن نعرض خطوط طرق تجريبية على أنها بيانات حقيقية. يلزم أولاً اعتماد مصدر، وبناء نموذج مكاني، والتحقق من التغطية والدقة في محافظة حجة.</p></div>
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-3" aria-label="متطلبات تفعيل شبكة الطرق">
        {requirements.map(({ title, description, icon: Icon }) => (
          <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
            <span className="inline-flex rounded-xl bg-blue-50 p-3 text-[#1E3A8A] dark:bg-blue-950/50 dark:text-blue-200"><Icon className="h-5 w-5" aria-hidden="true" /></span>
            <h2 className="mt-4 font-bold text-slate-900 dark:text-white">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
            <span className="mt-4 inline-flex rounded-full border border-amber-200 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:border-amber-900 dark:text-amber-200">بانتظار الاعتماد</span>
          </article>
        ))}
      </section>
      <p className="text-sm text-slate-500">دراسة MapLibre وPhoton وValhalla مسار بحث مستقل؛ لا يعني وجودها اعتماد أي مزود أو تشغيل توجيه إنتاجي.</p>
    </Container>
  );
}
