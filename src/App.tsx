import { useCallback, useEffect, useState } from 'react';
import { ChaptersView } from './components/ChaptersView';
import { Header } from './components/Header';
import { LetterExplorer } from './components/LetterExplorer';
import { MemoSheet } from './components/MemoSheet';
import { QuizMode, QuizTrainer } from './components/QuizTrainer';
import { ActiveTab, ContextType } from './types/tajwid';

const MISSED_STORAGE_KEY = 'tajwid_clair_missed_q_v1';

function loadMissedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(MISSED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string')
      : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('memo');
  const [explorerContext, setExplorerContext] = useState<ContextType>('noon');
  const [explorerLetter, setExplorerLetter] = useState<string>('ب');
  const [missedIds, setMissedIds] = useState<string[]>(loadMissedIds);
  const [quizInitialMode, setQuizInitialMode] = useState<QuizMode>('all');
  const [quizSessionNonce, setQuizSessionNonce] = useState(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(MISSED_STORAGE_KEY, JSON.stringify(missedIds));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [missedIds]);

  const handleInspectLetter = useCallback(
    (context: ContextType, letterChar: string) => {
      setExplorerContext(context);
      setExplorerLetter(letterChar);
      setActiveTab('explorer');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleRecordQuizResult = useCallback(
    (questionId: string, isFullyCorrect: boolean) => {
      setMissedIds((prev) => {
        if (isFullyCorrect) {
          return prev.filter((id) => id !== questionId);
        }
        return prev.includes(questionId) ? prev : [...prev, questionId];
      });
    },
    []
  );

  const handleClearMissed = useCallback(() => {
    setMissedIds([]);
  }, []);

  const handleStartErrorReview = useCallback(() => {
    setQuizInitialMode('errors');
    setQuizSessionNonce((n) => n + 1);
    setActiveTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectTab = useCallback((tab: ActiveTab) => {
    if (tab === 'quiz') {
      setQuizInitialMode('all');
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-slate-900">
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        missedCount={missedIds.length}
        onStartErrorReview={handleStartErrorReview}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {activeTab === 'memo' && (
          <MemoSheet
            onInspectLetter={handleInspectLetter}
            onStartQuiz={() => handleSelectTab('quiz')}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizTrainer
            key={quizSessionNonce}
            missedIds={missedIds}
            onRecordResult={handleRecordQuizResult}
            onClearMissed={handleClearMissed}
            onInspectLetter={handleInspectLetter}
            initialMode={quizInitialMode}
          />
        )}

        {activeTab === 'explorer' && (
          <LetterExplorer
            context={explorerContext}
            selectedChar={explorerLetter}
            onChangeContext={setExplorerContext}
            onSelectChar={setExplorerLetter}
          />
        )}

        {activeTab === 'chapters' && (
          <ChaptersView onOpenModuleTab={handleSelectTab} />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p className="font-medium text-slate-700">
            Tajwid Clair · Module 01 : Noon Sakinah, Tanween &amp; Meem Sakinah
          </p>
          <p>
            Lecture Hafs ‘an ‘Asim · Règles vérifiées avec exemples coraniques vocalisés
          </p>
        </div>
      </footer>
    </div>
  );
}
