import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronsUpDown,
  Lightbulb,
  Loader2,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import SectionTitle from '@/components/SectionTitle';
import Loading from '@/components/Loading';
import { supabase, type Exam, type Question, type QuestionDraft } from '@/lib/supabase';

type SortKey = 'default' | 'english' | 'order';

const emptyDraft = (isEnglish: boolean): QuestionDraft => ({
  question_text_ar: '',
  question_text_en: '',
  option_a: '',
  option_b: '',
  option_c: '',
  option_d: '',
  correct_option: 1,
  is_english: isEnglish,
  display_order: 0,
  explanation: '',
});

type ManageProps = {
  exams: Exam[];
  onRefreshExams: () => void;
};

export default function Manage({ exams, onRefreshExams }: ManageProps) {
  const [selectedExamId, setSelectedExamId] = useState<string>('');
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState<QuestionDraft>(emptyDraft(false));
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<QuestionDraft>(emptyDraft(false));
  const [newExamName, setNewExamName] = useState('');
  const [sort, setSort] = useState<SortKey>('default');

  const selectedExam = exams.find((e) => e.id === selectedExamId);

  useEffect(() => {
    if (!selectedExamId && exams.length > 0) setSelectedExamId(exams[0].id);
  }, [exams, selectedExamId]);

  useEffect(() => {
    if (!selectedExamId) return;
    let alive = true;
    setQuestions(null);
    setError(null);
    supabase
      .from('questions')
      .select('*')
      .eq('exam_id', selectedExamId)
      .order('display_order', { ascending: true })
      .then(({ data, error: err }) => {
        if (!alive) return;
        if (err) setError('تعذّر تحميل الأسئلة. حاول مجدداً.');
        else setQuestions(data ?? []);
      });
    return () => {
      alive = false;
    };
  }, [selectedExamId]);

  const sortedQuestions = (() => {
    if (!questions) return null;
    const list = [...questions];
    if (sort === 'english') list.sort((a, b) => Number(b.is_english) - Number(a.is_english));
    if (sort === 'order') list.sort((a, b) => a.display_order - b.display_order);
    return list;
  })();

  async function refetch() {
    if (!selectedExamId) return;
    const { data, error: err } = await supabase
      .from('questions')
      .select('*')
      .eq('exam_id', selectedExamId)
      .order('display_order', { ascending: true });
    if (err) setError('تعذّر تحديث الأسئلة.');
    else setQuestions(data ?? []);
  }

  async function handleAddQuestion(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedExamId) return;
    setBusy(true);
    setError(null);
    const nextOrder =
      Math.max(0, ...(questions ?? []).map((q) => q.display_order)) + 1;
    const { error: err } = await supabase.from('questions').insert({
      ...draft,
      exam_id: selectedExamId,
      display_order: draft.display_order || nextOrder,
    });
    setBusy(false);
    if (err) {
      setError('تعذّر حفظ السؤال. تأكد من تعبئة نص السؤال والخيارات.');
      return;
    }
    setDraft(emptyDraft(draft.is_english));
    setAdding(false);
    await refetch();
  }

  async function handleSaveEdit(id: string) {
    setBusy(true);
    setError(null);
    const { error: err } = await supabase
      .from('questions')
      .update(editDraft)
      .eq('id', id);
    setBusy(false);
    if (err) {
      setError('تعذّر حفظ التعديلات.');
      return;
    }
    setEditingId(null);
    await refetch();
  }

  async function handleDelete(id: string) {
    if (!window.confirm('هل أنت متأكد من حذف هذا السؤال نهائياً؟')) return;
    setBusy(true);
    setError(null);
    const { error: err } = await supabase.from('questions').delete().eq('id', id);
    setBusy(false);
    if (err) {
      setError('تعذّر حذف السؤال.');
      return;
    }
    await refetch();
  }

  async function handleAddExam(e: React.FormEvent) {
    e.preventDefault();
    const name = newExamName.trim();
    if (!name) return;
    setBusy(true);
    setError(null);
    const { data, error: err } = await supabase
      .from('exams')
      .insert({
        name_ar: name,
        name_en: '',
        description: 'امتحان جديد من إدارة الأسئلة',
        icon_key: 'file',
        duration_minutes: 30,
        display_order: exams.length + 1,
        is_published: true,
      })
      .select()
      .single();
    setBusy(false);
    if (err || !data) {
      setError('تعذّر إنشاء الامتحان الجديد.');
      return;
    }
    setNewExamName('');
    onRefreshExams();
    setSelectedExamId(data.id);
  }

  if (exams.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <p className="text-center text-sm font-bold text-muted">لا توجد امتحانات بعد.</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-up">
      <section className="bg-surface border-b border-line">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <h1 className="text-center text-3xl font-black text-ink">إدارة الأسئلة</h1>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm font-semibold leading-7 text-muted">
            أضف وعدّل واحذف أسئلة امتحانات المستوى لكل مادة على حدة.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {exams.map((exam) => (
              <button
                key={exam.id}
                onClick={() => {
                  setSelectedExamId(exam.id);
                  setAdding(false);
                  setEditingId(null);
                }}
                className={`rounded-full px-5 py-2 text-sm font-extrabold transition-colors ${
                  selectedExamId === exam.id
                    ? 'bg-maroon text-white shadow-card'
                    : 'border border-line bg-white text-ink hover:bg-maroon-50'
                }`}
              >
                {exam.name_ar}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 rounded-full border border-line bg-white px-3 py-1.5">
              <ChevronsUpDown className="h-4 w-4 text-muted" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="bg-transparent text-xs font-bold text-ink outline-none"
              >
                <option value="default">الترتيب الافتراضي</option>
                <option value="english">الأسئلة الإنجليزية أولاً</option>
                <option value="order">حسب رقم السؤال</option>
              </select>
            </div>
            <button
              onClick={() => {
                setDraft(emptyDraft(false));
                setAdding(true);
                setEditingId(null);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2 text-sm font-extrabold text-ink transition-colors hover:bg-gold-dark"
            >
              <Plus className="h-4 w-4" />
              سؤال جديد
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        {adding && (
          <form
            onSubmit={handleAddQuestion}
            className="mb-8 rounded-3xl border-2 border-gold bg-white p-6 shadow-card"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-ink">إضافة سؤال جديد</h3>
              <button
                type="button"
                onClick={() => setAdding(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted hover:bg-surface"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <QuestionFormFields draft={draft} setDraft={setDraft} />
            <div className="mt-5 flex items-center justify-end gap-3">
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-2.5 text-sm font-extrabold text-white transition-colors hover:bg-maroon-dark disabled:opacity-50"
              >
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                حفظ السؤال
              </button>
            </div>
          </form>
        )}

        <form onSubmit={handleAddExam} className="mb-8 flex flex-col gap-3 rounded-3xl border border-line bg-surface p-5 sm:flex-row sm:items-center">
          <label className="text-sm font-extrabold text-ink shrink-0">إضافة امتحان جديد:</label>
          <input
            value={newExamName}
            onChange={(e) => setNewExamName(e.target.value)}
            placeholder="اسم الامتحان بالعربية"
            className="flex-1 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink outline-none transition-colors focus:border-maroon"
          />
          <button
            type="submit"
            disabled={busy || !newExamName.trim()}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-maroon px-6 py-2.5 text-sm font-extrabold text-white transition-colors hover:bg-maroon-dark disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            إنشاء
          </button>
        </form>

        {!sortedQuestions ? (
          <Loading />
        ) : sortedQuestions.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-line bg-surface p-12 text-center">
            <p className="text-sm font-bold text-muted">لا توجد أسئلة في هذا الامتحان بعد.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedQuestions.map((q, idx) => {
              const isEditing = editingId === q.id;
              const options = [q.option_a, q.option_b, q.option_c, q.option_d];
              return (
                <article
                  key={q.id}
                  dir={q.is_english ? 'ltr' : 'rtl'}
                  className="rounded-3xl border border-line bg-white p-5 shadow-card sm:p-6"
                >
                  {isEditing ? (
                    <div>
                      <h3 className="mb-4 text-base font-extrabold text-maroon">تعديل السؤال</h3>
                      <QuestionFormFields draft={editDraft} setDraft={setEditDraft} />
                      <div className="mt-5 flex items-center justify-end gap-3">
                        <button
                          onClick={() => setEditingId(null)}
                          className="rounded-full border border-line px-5 py-2 text-sm font-extrabold text-ink hover:bg-surface"
                        >
                          إلغاء
                        </button>
                        <button
                          onClick={() => handleSaveEdit(q.id)}
                          disabled={busy}
                          className="inline-flex items-center gap-2 rounded-full bg-maroon px-5 py-2 text-sm font-extrabold text-white hover:bg-maroon-dark disabled:opacity-50"
                        >
                          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                          حفظ
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-maroon-50 text-xs font-extrabold text-maroon">
                            {idx + 1}
                          </span>
                          <div>
                            <p className="text-sm font-extrabold leading-7 text-ink sm:text-base">
                              {q.question_text_ar || q.question_text_en}
                            </p>
                            {q.is_english && (
                              <span className="mt-1 inline-block rounded-full bg-maroon-50 px-2.5 py-0.5 text-[10px] font-extrabold text-maroon">
                                English
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <button
                            onClick={() => {
                              setEditDraft({
                                question_text_ar: q.question_text_ar,
                                question_text_en: q.question_text_en,
                                option_a: q.option_a,
                                option_b: q.option_b,
                                option_c: q.option_c,
                                option_d: q.option_d,
                                correct_option: q.correct_option,
                                is_english: q.is_english,
                                display_order: q.display_order,
                                explanation: q.explanation,
                              });
                              setEditingId(q.id);
                              setAdding(false);
                            }}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-maroon transition-colors hover:bg-maroon-50"
                            aria-label="تعديل"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(q.id)}
                            disabled={busy}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
                            aria-label="حذف"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <div className="mt-4 grid gap-2 sm:grid-cols-2">
                        {options.map((opt, i) => {
                          const correct = q.correct_option === i + 1;
                          return (
                            <div
                              key={i}
                              className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold sm:text-sm ${
                                correct
                                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                                  : 'border-line bg-surface text-muted'
                              }`}
                            >
                              <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${
                                  correct ? 'bg-emerald-500 text-white' : 'bg-white text-muted'
                                }`}
                              >
                                {['أ', 'ب', 'ج', 'د'][i]}
                              </span>
                              {opt}
                              {correct && <CheckCircle2 className="ms-auto h-4 w-4 shrink-0 text-emerald-600" />}
                            </div>
                          );
                        })}
                      </div>
                      {q.explanation && (
                        <div className="mt-3 flex items-start gap-2 rounded-xl border border-gold/40 bg-gold-light/30 px-4 py-3">
                          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                          <p className="text-xs font-semibold leading-7 text-ink sm:text-sm">{q.explanation}</p>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {selectedExam && (
          <div className="mt-10 flex items-center justify-center gap-2 text-xs font-bold text-muted">
            <ArrowLeft className="h-4 w-4 text-maroon" />
            الأسئلة المعروضة تخص امتحان: {selectedExam.name_ar}
          </div>
        )}
      </div>
    </div>
  );
}

type FormFieldsProps = {
  draft: QuestionDraft;
  setDraft: React.Dispatch<React.SetStateAction<QuestionDraft>>;
};

function QuestionFormFields({ draft, setDraft }: FormFieldsProps) {
  const set = (patch: Partial<QuestionDraft>) => setDraft((d) => ({ ...d, ...patch }));
  const optionFields: { key: 'option_a' | 'option_b' | 'option_c' | 'option_d'; label: string }[] = [
    { key: 'option_a', label: 'الخيار أ' },
    { key: 'option_b', label: 'الخيار ب' },
    { key: 'option_c', label: 'الخيار ج' },
    { key: 'option_d', label: 'الخيار د' },
  ];

  return (
    <div className="grid gap-4">
      <label className="grid gap-1.5">
        <span className="text-xs font-extrabold text-ink">نص السؤال (عربي)</span>
        <textarea
          required
          rows={2}
          value={draft.question_text_ar}
          onChange={(e) => set({ question_text_ar: e.target.value })}
          className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink outline-none transition-colors focus:border-maroon"
        />
      </label>
      <label className="grid gap-1.5">
        <span className="text-xs font-extrabold text-ink">Question text (English — optional)</span>
        <textarea
          dir="ltr"
          rows={2}
          value={draft.question_text_en}
          onChange={(e) => set({ question_text_en: e.target.value })}
          className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink outline-none transition-colors focus:border-maroon"
        />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        {optionFields.map((f) => (
          <label key={f.key} className="grid gap-1.5">
            <span className="text-xs font-extrabold text-ink">{f.label}</span>
            <input
              required
              value={draft[f.key]}
              onChange={(e) => set({ [f.key]: e.target.value } as Partial<QuestionDraft>)}
              className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink outline-none transition-colors focus:border-maroon"
            />
          </label>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-5">
        <label className="flex items-center gap-2">
          <span className="text-xs font-extrabold text-ink">الإجابة الصحيحة:</span>
          <select
            value={draft.correct_option}
            onChange={(e) => set({ correct_option: Number(e.target.value) })}
            className="rounded-xl border border-line bg-white px-3 py-2 text-xs font-bold text-ink outline-none focus:border-maroon"
          >
            <option value={1}>أ</option>
            <option value={2}>ب</option>
            <option value={3}>ج</option>
            <option value={4}>د</option>
          </select>
        </label>
        <label className="flex items-center gap-2 text-xs font-extrabold text-ink">
          <input
            type="checkbox"
            checked={draft.is_english}
            onChange={(e) => set({ is_english: e.target.checked })}
            className="h-4 w-4 accent-[#6D0E26]"
          />
          سؤال إنجليزي (يُعرض من اليسار لليمين)
        </label>
        <label className="flex items-center gap-2">
          <span className="text-xs font-extrabold text-ink">ترتيب العرض:</span>
          <input
            type="number"
            min={0}
            value={draft.display_order}
            onChange={(e) => set({ display_order: Number(e.target.value) })}
            className="w-20 rounded-xl border border-line bg-white px-3 py-2 text-xs font-bold text-ink outline-none focus:border-maroon"
          />
        </label>
      </div>
      <label className="grid gap-1.5">
        <span className="text-xs font-extrabold text-ink">شرح السؤال (يظهر بعد التسليم)</span>
        <textarea
          rows={2}
          value={draft.explanation}
          onChange={(e) => set({ explanation: e.target.value })}
          className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink outline-none transition-colors focus:border-maroon"
        />
      </label>
    </div>
  );
}
