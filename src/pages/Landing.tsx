import { ArrowLeft, ClipboardList, GraduationCap, ShieldCheck, Sparkles, Target, Timer, TrendingUp } from 'lucide-react';
import SectionTitle from '@/components/SectionTitle';
import { examIcon } from '@/lib/icons';
import type { Exam } from '@/lib/supabase';

type LandingProps = {
  exams: Exam[];
  onOpenExam: (exam: Exam) => void;
};

const toolCards = [
  {
    icon: Timer,
    title: 'مؤقت زمني ذكي',
    desc: 'كل امتحان مزوّد بمؤقت تنازلي يحاكي ظروف الامتحان الفعلية وينتهي تلقائياً.',
  },
  {
    icon: TrendingUp,
    title: 'نتائج فورية',
    desc: 'احصل على درجتك مباشرة بعد التسليم مع مراجعة تفصيلية لكل سؤال.',
  },
  {
    icon: Target,
    title: 'قياس المستوى',
    desc: 'امتحانات مصممة لقياس مستواك في مهارات اللغات والرياضيات الأساسية.',
  },
  {
    icon: Sparkles,
    title: 'واجهة عربية أنيقة',
    desc: 'تصميم عربي بالكامل يدعم الاتجاه من اليمين لليسار مع تبديل تلقائي للإنجليزية.',
  },
];

export default function Landing({ exams, onOpenExam }: LandingProps) {
  return (
    <div className="animate-fade-up">
      <section className="bg-surface border-b border-line">
        <div className="mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-xs font-bold text-maroon sm:text-sm">
            <GraduationCap className="h-4 w-4" />
            الجامعة الأردنية العريقة — منصة بوصلة للتعليم
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-3xl font-black leading-snug text-ink sm:text-5xl sm:leading-tight">
            امتحانات المستوى — <span className="text-maroon">جامعة مؤتة</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base font-semibold leading-8 text-muted sm:text-lg">
            قِف على مستواك الأكاديمي قبل بداية الفصل الدراسي. امتحانات قصيرة ودقيقة في اللغة
            العربية والإنجليزية والمهارات الحاسوبية، مع نتائج فورية وتعليمات واضحة.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => onOpenExam(exams[0] ?? null)}
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-extrabold text-ink shadow-card transition-all duration-200 hover:bg-gold-dark hover:shadow-lift sm:text-base"
            >
              ابدأ الامتحان الآن
              <ArrowLeft className="h-4 w-4" />
            </button>
            <a
              href="#exams"
              className="inline-flex items-center gap-2 rounded-full border border-maroon px-7 py-3 text-sm font-extrabold text-maroon transition-colors duration-200 hover:bg-maroon hover:text-white sm:text-base"
            >
              تعرّف على الامتحانات
            </a>
          </div>
        </div>
      </section>

      <section id="exams" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <SectionTitle title="امتحانات المستوى" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {exams.map((exam) => {
            const Icon = examIcon(exam.icon_key);
            return (
              <article
                key={exam.id}
                className="group flex flex-col rounded-3xl border border-line bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-maroon-50 text-maroon transition-colors duration-300 group-hover:bg-maroon group-hover:text-gold">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-extrabold text-ink">{exam.name_ar}</h3>
                {exam.description && (
                  <p className="mt-2 flex-1 text-sm font-semibold leading-7 text-muted">
                    {exam.description}
                  </p>
                )}
                <div className="mt-4 flex items-center gap-2 text-xs font-bold text-muted">
                  <Timer className="h-4 w-4 text-maroon" />
                  مدة الامتحان: {exam.duration_minutes} دقيقة
                </div>
                <button
                  onClick={() => onOpenExam(exam)}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-extrabold text-ink transition-colors duration-200 hover:bg-gold-dark"
                >
                  ابدأ الامتحان
                  <ArrowLeft className="h-4 w-4" />
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-surface border-y border-line">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <SectionTitle title="أدوات ومجتمعات" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {toolCards.map((tool) => (
              <article
                key={tool.title}
                className="rounded-3xl border border-line bg-white p-6 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-maroon-50 text-maroon">
                  <tool.icon className="h-7 w-7" />
                </div>
                <h3 className="text-base font-extrabold text-ink">{tool.title}</h3>
                <p className="mt-2 text-xs font-semibold leading-6 text-muted sm:text-sm">
                  {tool.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <SectionTitle title="لماذا هذه المنصة؟" />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: ClipboardList,
              title: 'بنك أسئلة قابل للتوسعة',
              desc: 'يدير فريق الامتحانات الأسئلة ويحدّثها باستمرار من خلال لوحة إدارة مخصصة.',
            },
            {
              icon: ShieldCheck,
              title: 'تُحفظ نتائجك بأمان',
              desc: 'تُسجَّل كل محاولة امتحان في قاعدة بيانات آلية ليمكن الرجوع إليها لاحقاً.',
            },
            {
              icon: GraduationCap,
              title: 'تهيئة كاملة للفصل الأول',
              desc: 'تساعدك نتائج الامتحان على اختيار الشعبة الدراسية الأنسب لمستواك.',
            },
          ].map((f) => (
            <article key={f.title} className="flex gap-4 rounded-3xl border border-line bg-white p-6 shadow-card">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-maroon-50 text-maroon">
                <f.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-ink">{f.title}</h3>
                <p className="mt-1.5 text-sm font-semibold leading-7 text-muted">{f.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
