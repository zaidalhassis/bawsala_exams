import { BadgeCheck, Ban, Clock, Eye, FileText, HelpCircle, MousePointerClick, RefreshCw, ShieldCheck, Timer, Wifi } from 'lucide-react';
import SectionTitle from '@/components/SectionTitle';

const generalInstructions = [
  {
    icon: Clock,
    title: 'التزم بالوقت المحدد',
    desc: 'لكل امتحان مؤقت تنازلي يظهر أعلى الشاشة. ينتهي الامتحان ويُسلَّم تلقائياً عند وصول الوقت إلى الصفر.',
  },
  {
    icon: MousePointerClick,
    title: 'اختر إجابة واحدة لكل سؤال',
    desc: 'كل سؤال من نوع الاختيار من متعدد ويقبل إجابة واحدة فقط. يمكنك تعديل إجابتك قبل التسليم.',
  },
  {
    icon: Eye,
    title: 'راجع قبل التسليم',
    desc: 'إذا تركت أسئلة بدون إجابة سيظهر لك تنبيه قبل التسليم النهائي، فتأكد من الإجابة على جميع الأسئلة.',
  },
  {
    icon: RefreshCw,
    title: 'يمكنك إعادة المحاولة',
    desc: 'بعد ظهور النتيجة يمكنك إعادة الامتحان من جديد في أي وقت لتحسين مستواك.',
  },
  {
    icon: Wifi,
    title: 'تحقق من الاتصال',
    desc: 'تحتاج اتصالاً بالإنترنت أثناء الامتحان لحفظ نتيجتك. لن تُحفَظ النتائج إذا انقطع الاتصال.',
  },
  {
    icon: ShieldCheck,
    title: 'النزاهة الأكاديمية',
    desc: 'اعتمد على نفسك؛ هذه الامتحانات لقياس مستواك الحقيقي لاختيار الشعبة الأنسب لك.',
  },
];

const englishInstructions = [
  'The exam is multiple-choice with one correct answer per question.',
  'A countdown timer is shown at the top; the exam submits automatically when time runs out.',
  'English questions are displayed left-to-right automatically.',
  'You can change your answer any time before submitting.',
  'Your score appears instantly after submission with time spent.',
];

export default function Instructions() {
  return (
    <div className="animate-fade-up">
      <section className="bg-surface border-b border-line">
        <div className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 sm:py-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-xs font-bold text-maroon sm:text-sm">
            <FileText className="h-4 w-4" />
            قبل أن تبدأ
          </span>
          <h1 className="mt-5 text-3xl font-black text-ink sm:text-4xl">تعليمات الامتحان</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm font-semibold leading-8 text-muted sm:text-base">
            اقرأ التعليمات التالية بعناية قبل بدء أي امتحان من امتحانات المستوى في جامعة مؤتة،
            لضمان تجربة سلسة ونتيجة دقيقة تعبّر عن مستواك الحقيقي.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <SectionTitle title="التعليمات العامة" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {generalInstructions.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-line bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-maroon-50 text-maroon">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="text-base font-extrabold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm font-semibold leading-7 text-muted">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-surface border-y border-line">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <SectionTitle title="Exam Instructions (English)" />
          <div dir="ltr" className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
            <ul className="grid gap-4">
              {englishInstructions.map((line) => (
                <li key={line} className="flex items-start gap-3 text-sm font-semibold leading-7 text-ink sm:text-base">
                  <BadgeCheck className="mt-1 h-5 w-5 shrink-0 text-maroon" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <div className="rounded-3xl border-2 border-gold bg-gold-light/30 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold text-ink">
              <HelpCircle className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-ink">لديك سؤال؟</h3>
              <p className="mt-2 text-sm font-semibold leading-7 text-muted">
                لأي استفسار حول امتحانات المستوى أو صعوبة تقنية أثناء الامتحان، تواصل معنا عبر
                الرقم <span className="font-extrabold text-maroon">0795703485</span> أو عبر موقع
                منصة بوصلة.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-bold text-muted">
                <Timer className="h-4 w-4 text-maroon" />
                نتمنى لك التوفيق والنجاح
                <Ban className="h-4 w-4 text-maroon" />
                ممنوع اقتحام قواعد الامتحان
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
