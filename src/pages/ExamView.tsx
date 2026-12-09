import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Lightbulb,
  ListChecks,
  LogOut,
  RotateCcw,
  X,
  XCircle,
} from 'lucide-react';
import { formatArabicTime } from '@/lib/constants';
import { examIcon } from '@/lib/icons';
import { supabase, type Exam, type Question } from '@/lib/supabase';

type Stage = 'intro' | 'running' | 'results';

type AnswerMap = Record<string, number>;

type ExamViewProps = {
  exam: Exam;
  onExit: () => void;
};

const optionLabels = ['أ', 'ب', 'ج', 'د'];

export default function ExamView({ exam, onExit }: ExamViewProps) {
  const [stage, setStage] = useState<Stage>('intro');
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [remaining, setRemaining] = useState(0);
  const [score, setScore] = useState(0);
  const [timeSpent, setTimeSpent] = useState(0);
  const [showExitModal, setShowExitModal] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(true);
  const startedAtRef = useRef(0);
  const savedRef = useRef(false);

  useEffect(() => {
    let alive = true;
    setQuestions(null);
    setLoadError(null);
    supabase
      .from('questions')
      .select('*')
      .eq('exam_id', exam.id)
      .order('display_order', { ascending: true })
      .then(({ data, error }) => {
        if (!alive) return;
        if (error) setLoadError('تعذّر تحميل الأسئلة. تحقق من الاتصال وحاول مجدداً.');
        else setQuestions(data ?? []);
      });
    return () => {
      alive = false;
    };
  }, [exam.id]);

  const totalDuration = exam.duration_minutes * 60;

  useEffect(() => {
    if (stage !== 'running' || showExitModal) return;
    const id = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - startedAtRef.current) / 1000);
      const left = totalDuration - elapsed;
      setTimeSpent(elapsed);
      setRemaining(Math.max(left, 0));
      if (left <= 0) finish();
    }, 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, totalDuration, questions, showExitModal]);

  const answeredCount = useMemo(
    () => questions?.filter((q) => answers[q.id] !== undefined).length ?? 0,
    [questions, answers]
  );

  function startExam() {
    startedAtRef.current = Date.now();
    setRemaining(totalDuration);
    setAnswers({});
    setCurrent(0);
    setReviewOpen(true);
    setStage('running');
  }

  function finish() {
    if (stage === 'results') return;
    const finalScore =
      questions?.reduce((acc, q) => (answers[q.id] === q.correct_option ? acc + 1 : acc), 0) ?? 0;
    setScore(finalScore);
    setStage('results');
    if (savedRef.current) return;
    savedRef.current = true;
    void supabase.from('exam_attempts').insert({
      exam_id: exam.id,
      score: finalScore,
      total_questions: questions?.length ?? 0,
      answers,
      time_spent_seconds: Math.floor((Date.now() - startedAtRef.current) / 1000),
    });
  }

  function confirmExit() {
    setShowExitModal(false);
    onExit();
  }

  if (stage === 'intro') {
    const Icon = examIcon(exam.icon_key);
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 animate-fade-up">
        <div className="rounded-3xl border border-line bg-white p-8 text-center shadow-card sm:p-12">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-maroon-50 text-maroon">
            <Icon className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-black text-ink sm:text-3xl">امتحان {exam.name_ar}</h1>
          <p className="mx-auto mt-3 max-w-xl text-sm font-semibold leading-7 text-muted sm:text-base">
            {exam.description}
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { label: 'عدد الأسئلة', value: questions ? `${questions.length}` : '...' },
              { label: 'المدة', value: `${exam.duration_minutes} دقيقة` },
              { label: 'نوع الأسئلة', value: 'اختيار من متعدد' },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-line bg-surface p-4">
                <p className="text-xs font-bold text-muted">{s.label}</p>
                <p className="mt-1 text-lg font-extrabold text-maroon">{s.value}</p>
              </div>
            ))}
          </div>
          {loadError && (
            <p className="mt-6 flex items-center justify-center gap-2 text-sm font-bold text-red-600">
              <AlertTriangle className="h-4 w-4" />
              {loadError}
            </p>
          )}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={startExam}
              disabled={!questions || questions.length === 0 || !!loadError}
              className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3 text-sm font-extrabold text-ink transition-all duration-200 hover:bg-gold-dark disabled:cursor-not-allowed disabled:opacity-50 sm:text-base"
            >
              ابدأ الآن
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={onExit}
              className="rounded-full border border-line px-8 py-3 text-sm font-extrabold text-ink transition-colors hover:bg-surface sm:text-base"
            >
              رجوع
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'running' && questions && questions.length > 0) {
    const q = questions[current];
    const dir = q.is_english ? 'ltr' : 'rtl';
    const options = [q.option_a, q.option_b, q.option_c, q.option_d];
    const chosen = answers[q.id];
    const lowTime = remaining <= 60;

    return (
      <div className="relative mx-auto max-w-3xl px-4 py-8 sm:px-6 animate-fade-up">
        {showExitModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 animate-fade-in">
            <div className="w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-lift sm:p-8">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-maroon-50 text-maroon">
                <LogOut className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-black text-ink">هل أنت متأكد من الخروج؟</h3>
              <p className="mt-2 text-sm font-semibold leading-7 text-muted">
                سيتم إلغاء الامتحان ولم تُحفَظ إجاباتك. هل تريد الخروج من الامتحان؟
              </p>
              <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
                <button
                  onClick={confirmExit}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-maroon px-6 py-2.5 text-sm font-extrabold text-white transition-colors hover:bg-maroon-dark"
                >
                  <LogOut className="h-4 w-4" />
                  نعم، خروج
                </button>
                <button
                  onClick={() => setShowExitModal(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-2.5 text-sm font-extrabold text-ink transition-colors hover:bg-gold-dark"
                >
                  متابعة الامتحان
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-line bg-white px-5 py-3 shadow-card">
          <span className="flex items-center gap-2 text-sm font-extrabold text-ink">
            <Clock className={`h-5 w-5 ${lowTime ? 'text-red-600' : 'text-maroon'}`} />
            <span className={lowTime ? 'text-red-600' : 'text-maroon'}>
              {formatArabicTime(Math.max(remaining, 0))}
            </span>
          </span>
          <span className="hidden text-sm font-bold text-muted sm:block">
            السؤال {current + 1} من {questions.length}
          </span>
          <button
            onClick={() => setShowExitModal(true)}
            className="inline-flex items-center gap-2 rounded-full border-2 border-red-200 bg-red-50 px-4 py-1.5 text-xs font-extrabold text-red-700 transition-colors hover:border-red-600 hover:bg-red-600 hover:text-white sm:text-sm"
          >
            <LogOut className="h-4 w-4" />
            خروج من الامتحان
          </button>
        </div>

        <div className="mb-3 flex items-center justify-between text-xs font-bold text-muted sm:hidden">
          <span>السؤال {current + 1} من {questions.length}</span>
          <span>أجبت على {answeredCount}</span>
        </div>

        <div className="mb-6 h-2 overflow-hidden rounded-full bg-maroon-50">
          <div
            className="h-full rounded-full bg-maroon transition-all duration-300"
            style={{ width: `${((current + 1) / questions.length) * 100}%` }}
          />
        </div>

        <div
          key={q.id}
          dir={dir}
          className="animate-fade-in rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8"
        >
          <p className="text-lg font-extrabold leading-9 text-ink sm:text-xl">
            {q.question_text_ar || q.question_text_en}
          </p>
          <div className="mt-6 grid gap-3">
            {options.map((opt, i) => {
              const optionNumber = i + 1;
              const selected = chosen === optionNumber;
              return (
                <button
                  key={i}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optionNumber }))}
                  className={`flex items-center gap-3 rounded-2xl border-2 px-5 py-3.5 text-right text-sm font-bold transition-all duration-200 sm:text-base ${
                    selected
                      ? 'border-maroon bg-maroon-50 text-maroon shadow-card'
                      : 'border-line bg-white text-ink hover:border-maroon-200 hover:bg-maroon-50'
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                      selected ? 'bg-maroon text-white' : 'bg-surface text-muted'
                    }`}
                  >
                    {optionLabels[i]}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            onClick={() => setCurrent((c) => Math.max(c - 1, 0))}
            disabled={current === 0}
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-2.5 text-sm font-extrabold text-ink transition-colors hover:bg-surface disabled:opacity-40"
          >
            <ArrowRight className="h-4 w-4" />
            السابق
          </button>
          {current === questions.length - 1 ? (
            <button
              onClick={() => {
                if (answeredCount < questions.length) {
                  const proceed = window.confirm(
                    `لديك ${questions.length - answeredCount} سؤال بدون إجابة. هل تريد التسليم الآن؟`
                  );
                  if (!proceed) return;
                }
                finish();
              }}
              className="inline-flex items-center gap-2 rounded-full bg-maroon px-8 py-2.5 text-sm font-extrabold text-white transition-colors hover:bg-maroon-dark"
            >
              <CheckCircle2 className="h-4 w-4" />
              تسليم الامتحان
            </button>
          ) : (
            <button
              onClick={() => setCurrent((c) => Math.min(c + 1, questions.length - 1))}
              className="inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-2.5 text-sm font-extrabold text-white transition-colors hover:bg-maroon-dark"
            >
              التالي
              <ArrowLeft className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  if (stage === 'results' && questions) {
    const percent = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
    const passed = percent >= 50;
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 animate-fade-up">
        <div className="rounded-3xl border border-line bg-white p-8 text-center shadow-card sm:p-12">
          <div
            className={`mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full ${
              passed ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
            }`}
          >
            <Award className="h-10 w-10" />
          </div>
          <h1 className="text-2xl font-black text-ink sm:text-3xl">
            {passed ? 'أحسنت! نتيجة جيدة' : 'تحتاج إلى مزيد من التدريب'}
          </h1>
          <p className="mt-3 text-sm font-semibold text-muted sm:text-base">
            امتحان {exam.name_ar}
          </p>
          <div className="mx-auto mt-8 max-w-md">
            <div className="flex items-end justify-center gap-2">
              <span className="text-6xl font-black text-maroon">{percent}%</span>
            </div>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-maroon-50">
              <div
                className={`h-full rounded-full transition-all duration-700 ${passed ? 'bg-emerald-500' : 'bg-red-500'}`}
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { label: 'الإجابات الصحيحة', value: `${score}`, icon: CheckCircle2, color: 'text-emerald-600' },
              { label: 'الإجابات الخاطئة', value: `${questions.length - score}`, icon: XCircle, color: 'text-red-600' },
              { label: 'الوقت المستغرق', value: formatArabicTime(timeSpent), icon: Clock, color: 'text-maroon' },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-line bg-surface p-4">
                <s.icon className={`mx-auto h-5 w-5 ${s.color}`} />
                <p className="mt-2 text-xs font-bold text-muted">{s.label}</p>
                <p className="mt-1 text-lg font-extrabold text-ink">{s.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => {
                savedRef.current = false;
                setStage('intro');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-extrabold text-ink transition-colors hover:bg-gold-dark sm:text-base"
            >
              <RotateCcw className="h-4 w-4" />
              إعادة الامتحان
            </button>
            <button
              onClick={onExit}
              className="rounded-full border border-line px-7 py-3 text-sm font-extrabold text-ink transition-colors hover:bg-surface sm:text-base"
            >
              الرئيسية
            </button>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
          <button
            onClick={() => setReviewOpen((v) => !v)}
            className="flex w-full items-center justify-between gap-3"
          >
            <span className="flex items-center gap-2 text-lg font-extrabold text-ink">
              <ListChecks className="h-5 w-5 text-maroon" />
              مراجعة الأسئلة مع الشرح
            </span>
            <span className="text-xs font-bold text-muted">{reviewOpen ? 'إخفاء' : 'إظهار'}</span>
          </button>
          {reviewOpen && (
            <div className="mt-6 grid gap-4">
              {questions.map((q, idx) => {
                const chosen = answers[q.id];
                const isCorrect = chosen === q.correct_option;
                const options = [q.option_a, q.option_b, q.option_c, q.option_d];
                return (
                  <article
                    key={q.id}
                    dir={q.is_english ? 'ltr' : 'rtl'}
                    className={`rounded-2xl border p-5 ${
                      isCorrect ? 'border-emerald-200 bg-emerald-50/40' : 'border-red-200 bg-red-50/40'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {isCorrect ? (
                        <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
                      ) : (
                        <XCircle className="mt-1 h-5 w-5 shrink-0 text-red-600" />
                      )}
                      <p className="text-sm font-extrabold leading-8 text-ink sm:text-base">
                        {idx + 1}. {q.question_text_ar || q.question_text_en}
                      </p>
                    </div>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {options.map((opt, i) => {
                        const optionNumber = i + 1;
                        const correct = q.correct_option === optionNumber;
                        const chosenWrong = chosen === optionNumber && !isCorrect;
                        return (
                          <div
                            key={i}
                            className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold sm:text-sm ${
                              correct
                                ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                                : chosenWrong
                                  ? 'border-red-400 bg-red-50 text-red-800'
                                  : 'border-line bg-white text-muted'
                            }`}
                          >
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${
                                correct
                                  ? 'bg-emerald-500 text-white'
                                  : chosenWrong
                                    ? 'bg-red-500 text-white'
                                    : 'bg-surface text-muted'
                              }`}
                            >
                              {optionLabels[i]}
                            </span>
                            {opt}
                          </div>
                        );
                      })}
                    </div>
                    {q.explanation && (
                      <div className="mt-3 flex items-start gap-2 rounded-xl border border-gold/40 bg-gold-light/30 px-4 py-3">
                        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                        <p className="text-xs font-semibold leading-7 text-ink sm:text-sm">
                          {q.explanation}
                        </p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-center text-sm font-bold text-muted">جارٍ تجهيز الامتحان...</p>
    </div>
  );
}
