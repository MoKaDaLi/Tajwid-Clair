import { useCallback, useEffect, useState } from 'react';
import { ChaptersView } from './components/ChaptersView';
import { Header } from './components/Header';
import { LetterExplorer } from './components/LetterExplorer';
import { MemoSheet } from './components/MemoSheet';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { QuizTrainer } from './components/QuizTrainer';
import { UI_STRINGS } from './data/i18n';
import {
  ActiveTab,
  ContextType,
  Language,
  ModuleId,
  QuizQuestion,
  QuizScope,
  ThemeMode,
} from './types/tajwid';
import {
  DEFAULT_PROGRESS,
  loadStoredLanguage,
  loadStoredProgress,
  loadStoredTheme,
  saveActiveQuizSession,
  saveStoredLanguage,
  saveStoredProgress,
  saveStoredTheme,
  StoredProgress,
  syncAndLoadQuestionBank,
} from './utils/offlineStorage';

export default function App() {
  const [lang, setLang] = useState<Language>(() => loadStoredLanguage());
  const [theme, setTheme] = useState<ThemeMode>(() => loadStoredTheme());
  const [activeTab, setActiveTab] = useState<ActiveTab>('memo');
  const [activeModule, setActiveModule] =
    useState<ModuleId>('noon-meem-sakinah');
  const [explorerContext, setExplorerContext] = useState<ContextType>('noon');
  const [explorerLetter, setExplorerLetter] = useState<string>('ب');

  const [questionBank] = useState<QuizQuestion[]>(() =>
    syncAndLoadQuestionBank()
  );
  const [progress, setProgress] = useState<StoredProgress>(() =>
    loadStoredProgress()
  );

  const [quizScope, setQuizScope] = useState<QuizScope>('noon-meem-sakinah');
  const [autoStartScope, setAutoStartScope] = useState(false);
  const [quizSessionNonce, setQuizSessionNonce] = useState(0);

  // Sync HTML dir/lang & document title + persist language offline
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'تجويد واضح — تعلّم ومراجعة أحكام التجويد'
        : 'Tajwid Clair — Apprentissage et révision du Tajwid';
    saveStoredLanguage(lang);
  }, [lang]);

  // Sync HTML .dark class & theme-color meta + persist theme offline
  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle('dark', theme === 'dark');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        theme === 'dark' ? '#0F172A' : '#FFFFFF'
      );
    }
    saveStoredTheme(theme);
  }, [theme]);

  useEffect(() => {
    saveStoredProgress(progress);
  }, [progress]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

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

  const openQuizWithScope = useCallback(
    (scope: QuizScope, autoStart: boolean) => {
      setQuizScope(scope);
      setAutoStartScope(autoStart);
      setQuizSessionNonce((n) => n + 1);
      setActiveTab('quiz');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleStartErrorReview = useCallback(() => {
    openQuizWithScope('errors', true);
  }, [openQuizWithScope]);

  const handleStartMockExam = useCallback(() => {
    openQuizWithScope('mock-exam', true);
  }, [openQuizWithScope]);

  const handleStartModuleQuiz = useCallback(
    (moduleId: ModuleId) => {
      setActiveModule(moduleId);
      openQuizWithScope(moduleId, false);
    },
    [openQuizWithScope]
  );

  const handleSelectTab = useCallback(
    (tab: ActiveTab) => {
      if (tab === 'quiz') {
        openQuizWithScope(activeModule, false);
        return;
      }
      setActiveTab(tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeModule, openQuizWithScope]
  );

  const handleOpenModule = useCallback(
    (moduleId: ModuleId, tab: ActiveTab = 'memo') => {
      setActiveModule(moduleId);
      if (tab === 'quiz') {
        openQuizWithScope(moduleId, false);
        return;
      }
      setActiveTab(tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [openQuizWithScope]
  );

  const footerStrings = UI_STRINGS[lang].footer;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] dark:bg-[#0F172A] text-slate-900 dark:text-[#F8FAFC] transition-colors duration-200">
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        missedCount={progress.missedIds.length}
        onStartErrorReview={handleStartErrorReview}
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {activeTab === 'memo' && (
          <MemoSheet
            lang={lang}
            activeModule={activeModule}
            onSelectModule={setActiveModule}
            onInspectLetter={handleInspectLetter}
            onStartModuleQuiz={handleStartModuleQuiz}
            onStartMockExam={handleStartMockExam}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizTrainer
            key={quizSessionNonce}
            lang={lang}
            questionBank={questionBank}
            progress={progress}
            onRecordResult={handleRecordQuizResult}
            onClearMissed={handleClearMissed}
            onResetProgress={handleResetProgress}
            onInspectLetter={handleInspectLetter}
            initialScope={quizScope}
            autoStartScope={autoStartScope}
          />
        )}

        {activeTab === 'explorer' && (
          <LetterExplorer
            lang={lang}
            context={explorerContext}
            selectedChar={explorerLetter}
            onChangeContext={setExplorerContext}
            onSelectChar={setExplorerLetter}
          />
        )}

        {activeTab === 'chapters' && (
          <ChaptersView
            lang={lang}
            activeModule={activeModule}
            onOpenModule={handleOpenModule}
            onStartMockExam={handleStartMockExam}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1E293B] mt-12 transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-[#94A3B8]">
          <div className="space-y-1">
            <p className="font-medium text-slate-700 dark:text-[#F8FAFC]">
              {footerStrings.line1}
            </p>
            <p>{footerStrings.line2}</p>
          </div>
          <PWAInstallButton lang={lang} />
        </div>
      </footer>

      <OfflineIndicator lang={lang} />
    </div>
  );
}
