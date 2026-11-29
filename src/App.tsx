import { useCallback, useEffect, useState } from 'react';
import { ChaptersView } from './components/ChaptersView';
import { Header } from './components/Header';
import { LetterExplorer } from './components/LetterExplorer';
import { MemoSheet } from './components/MemoSheet';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { QuizMode, QuizTrainer } from './components/QuizTrainer';
import { ActiveTab, ContextType, QuizQuestion } from './types/tajwid';
import {
  DEFAULT_PROGRESS,
  loadStoredProgress,
  saveActiveQuizSession,
  saveStoredProgress,
  StoredProgress,
  syncAndLoadQuestionBank,
} from './utils/offlineStorage';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('memo');
  const [explorerContext, setExplorerContext] = useState<ContextType>('noon');
  const [explorerLetter, setExplorerLetter] = useState<string>('ب');

  // Question bank & progression loaded and synced with localStorage for 100% offline usage
  const [questionBank] = useState<QuizQuestion[]>(() =>
    syncAndLoadQuestionBank()
  );
  const [progress, setProgress] = useState<StoredProgress>(() =>
    loadStoredProgress()
  );

  const [quizInitialMode, setQuizInitialMode] = useState<QuizMode>('all');
  const [forceFreshQuizMode, setForceFreshQuizMode] = useState(false);
  const [quizSessionNonce, setQuizSessionNonce] = useState(0);

  useEffect(() => {
    saveStoredProgress(progress);
  }, [progress]);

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
      setProgress((prev) => {
        const nextStreak = isFullyCorrect ? prev.currentStreak + 1 : 0;
        const nextBestStreak = Math.max(prev.bestStreak, nextStreak);
        const nextMissed = isFullyCorrect
          ? prev.missedIds.filter((id) => id !== questionId)
          : prev.missedIds.includes(questionId)
          ? prev.missedIds
          : [...prev.missedIds, questionId];
        const nextMastered = isFullyCorrect
          ? prev.masteredIds.includes(questionId)
            ? prev.masteredIds
            : [...prev.masteredIds, questionId]
          : prev.masteredIds.filter((id) => id !== questionId);

        return {
          totalAnswered: prev.totalAnswered + 1,
          totalCorrect: prev.totalCorrect + (isFullyCorrect ? 1 : 0),
          currentStreak: nextStreak,
          bestStreak: nextBestStreak,
          missedIds: nextMissed,
          masteredIds: nextMastered,
          lastUpdated: new Date().toISOString(),
        };
      });
    },
    []
  );

  const handleClearMissed = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      missedIds: [],
      lastUpdated: new Date().toISOString(),
    }));
  }, []);

  const handleResetProgress = useCallback(() => {
    saveActiveQuizSession(null);
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const handleStartErrorReview = useCallback(() => {
    setQuizInitialMode('errors');
    setForceFreshQuizMode(true);
    setQuizSessionNonce((n) => n + 1);
    setActiveTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectTab = useCallback((tab: ActiveTab) => {
    if (tab === 'quiz') {
      setQuizInitialMode('all');
      setForceFreshQuizMode(false);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-slate-900">
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        missedCount={progress.missedIds.length}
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
            questionBank={questionBank}
            progress={progress}
            onRecordResult={handleRecordQuizResult}
            onClearMissed={handleClearMissed}
            onResetProgress={handleResetProgress}
            onInspectLetter={handleInspectLetter}
            initialMode={quizInitialMode}
            forceFreshMode={forceFreshQuizMode}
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div className="space-y-1">
            <p className="font-medium text-slate-700">
              Tajwid Clair · Module 01 : Noon Sakinah, Tanween &amp; Meem Sakinah
            </p>
            <p>
              Lecture Hafs ‘an ‘Asim · Disponible 100 % hors ligne (polices arabes et progression en cache local)
            </p>
          </div>
          <PWAInstallButton />
        </div>
      </footer>

      <OfflineIndicator />
    </div>
  );
}
