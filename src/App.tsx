import { useCallback, useEffect, useState } from 'react';
import Header, { type TabKey } from '@/components/Header';
import Footer from '@/components/Footer';
import Landing from '@/pages/Landing';
import ExamView from '@/pages/ExamView';
import Instructions from '@/pages/Instructions';
import Manage from '@/pages/Manage';
import Loading from '@/components/Loading';
import { supabase, type Exam } from '@/lib/supabase';

export default function App() {
  const [tab, setTab] = useState<TabKey>('home');
  const [activeExam, setActiveExam] = useState<Exam | null>(null);
  const [exams, setExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState(true);

  const loadExams = useCallback(async () => {
    const { data, error } = await supabase
      .from('exams')
      .select('*')
      .eq('is_published', true)
      .order('display_order', { ascending: true });
    if (!error) setExams(data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadExams();
  }, [loadExams]);

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);

  const openExam = useCallback((exam: Exam | null) => {
    if (!exam) return;
    setActiveExam(exam);
  }, []);

  const navigate = useCallback((next: TabKey) => {
    setTab(next);
    setActiveExam(null);
    window.scrollTo({ top: 0 });
  }, []);

  const exitExam = useCallback(() => {
    setActiveExam(null);
    setTab('exams');
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white font-cairo text-ink">
      <Header active={tab} onNavigate={navigate} />
      <main className="flex-1">
        {activeExam ? (
          <ExamView key={activeExam.id} exam={activeExam} onExit={exitExam} />
        ) : loading ? (
          <Loading label="جارٍ تحميل الامتحانات..." />
        ) : tab === 'home' ? (
          <Landing exams={exams} onOpenExam={openExam} />
        ) : tab === 'exams' ? (
          <Landing exams={exams} onOpenExam={openExam} />
        ) : tab === 'instructions' ? (
          <Instructions />
        ) : (
          <Manage exams={exams} onRefreshExams={loadExams} />
        )}
      </main>
      <Footer />
    </div>
  );
}
