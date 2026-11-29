import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  Play,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Trash2,
  XCircle,
} from 'lucide-react';
import { UI_STRINGS } from '../data/i18n';
import {
  findQuizOptionLabel,
  QUIZ_OPTION_GROUPS,
  QUIZ_STEP_PROMPTS,
} from '../data/quizOptions';
import { RULE_THEMES, TAJWID_MODULES } from '../data/tajwidModules';
import {
  ContextType,
  Language,
  Module1Subset,
  ModuleId,
  QuizChoiceOption,
  QuizQuestion,
  QuizScope,
} from '../types/tajwid';
import {
  loadActiveQuizSession,
  saveActiveQuizSession,
  SessionAnswerRecord,
  StoredProgress,
  StoredQuizSession,
} from '../utils/offlineStorage';

interface QuizTrainerProps {
  lang: Language;
  questionBank: QuizQuestion[];
  progress: StoredProgress;
  onRecordResult: (questionId: string, isFullyCorrect: boolean) => void;
  onClearMissed: () => void;
  onResetProgress: () => void;
  onInspectLetter: (context: ContextType, letterChar: string) => void;
  initialScope?: QuizScope;
  autoStartScope?: boolean;
}

type QuizPhase = 'setup' | 'active' | 'complete';

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildBalancedDeck(
  bank: QuizQuestion[],
  scope: QuizScope,
  missedIds: string[],
  length?: number,
  m1Subset: Module1Subset = 'all'
): QuizQuestion[] {
  if (scope === 'errors') {
    const missedSet = new Set(missedIds);
    return shuffleArray(bank.filter((q) => missedSet.has(q.id)));
  }

  if (scope === 'mock-exam') {
    // 30 questions equitably drawn across all 4 modules: 8 M1 (4 noon + 4 meem), 8 M2, 7 M3, 7 M4
    const m1Noon = shuffleArray(
      bank.filter(
        (q) => q.moduleId === 'noon-meem-sakinah' && q.subContext === 'noon'
      )
    ).slice(0, 4);
    const m1Meem = shuffleArray(
      bank.filter(
        (q) => q.moduleId === 'noon-meem-sakinah' && q.subContext === 'meem'
      )
    ).slice(0, 4);
    const m2 = shuffleArray(
      bank.filter((q) => q.moduleId === 'qalqalah')
    ).slice(0, 8);
    const m3 = shuffleArray(bank.filter((q) => q.moduleId === 'madd')).slice(
      0,
      7
    );
    const m4 = shuffleArray(
      bank.filter((q) => q.moduleId === 'lam-sakinah')
    ).slice(0, 7);
    return shuffleArray([...m1Noon, ...m1Meem, ...m2, ...m3, ...m4]);
  }

  if (scope === 'noon-meem-sakinah') {
    const noonPool = shuffleArray(
      bank.filter(
        (q) => q.moduleId === 'noon-meem-sakinah' && q.subContext === 'noon'
      )
    );
    const meemPool = shuffleArray(
      bank.filter(
        (q) => q.moduleId === 'noon-meem-sakinah' && q.subContext === 'meem'
      )
    );
    if (m1Subset === 'noon') {
      return length ? noonPool.slice(0, length) : noonPool;
    }
    if (m1Subset === 'meem') {
      return length ? meemPool.slice(0, length) : meemPool;
    }
    if (length && length < noonPool.length + meemPool.length) {
      const noonCount = Math.ceil(length / 2);
      const meemCount = length - noonCount;
      return shuffleArray([
        ...noonPool.slice(0, noonCount),
        ...meemPool.slice(0, meemCount),
      ]);
    }
    return shuffleArray([...noonPool, ...meemPool]);
  }

  const modulePool = shuffleArray(bank.filter((q) => q.moduleId === scope));
  return length ? modulePool.slice(0, length) : modulePool;
}

export function QuizTrainer({
  lang,
  questionBank,
  progress,
  onRecordResult,
  onClearMissed,
  onResetProgress,
  onInspectLetter,
  initialScope = 'noon-meem-sakinah',
  autoStartScope = false,
}: QuizTrainerProps) {
  const t = UI_STRINGS[lang].quiz;
  const questionMap = useMemo(
    () => new Map(questionBank.map((q) => [q.id, q])),
    [questionBank]
  );

  const [savedSession, setSavedSession] = useState<StoredQuizSession | null>(
    () => loadActiveQuizSession()
  );

  const [scope, setScope] = useState<QuizScope>(initialScope);
  const [m1Subset, setM1Subset] = useState<Module1Subset>('all');
  const [phase, setPhase] = useState<QuizPhase>(() =>
    autoStartScope ? 'active' : 'setup'
  );

  const [deck, setDeck] = useState<QuizQuestion[]>(() => {
    if (autoStartScope) {
      return buildBalancedDeck(
        questionBank,
        initialScope,
        progress.missedIds,
        initialScope === 'mock-exam' ? 30 : undefined,
        'all'
      );
    }
    return [];
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedStepA, setSelectedStepA] = useState<string | null>(null);
  const [selectedStepB, setSelectedStepB] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [showHelper, setShowHelper] = useState(true);
  const [sessionScore, setSessionScore] = useState(0);
  const [sessionAnswered, setSessionAnswered] = useState(0);
  const [sessionMissedIds, setSessionMissedIds] = useState<string[]>([]);
  const [sessionResults, setSessionResults] = useState<SessionAnswerRecord[]>(
    []
  );

  // Persist active session offline
  useEffect(() => {
    if (phase === 'active' && deck.length > 0) {
      const snapshot: StoredQuizSession = {
        scope,
        m1Subset,
        deckIds: deck.map((q) => q.id),
        currentIndex,
        sessionScore,
        sessionAnswered,
        sessionMissedIds,
        sessionResults,
      };
      saveActiveQuizSession(snapshot);
      setSavedSession(snapshot);
    } else if (phase === 'complete') {
      saveActiveQuizSession(null);
      setSavedSession(null);
    }
  }, [
    phase,
    scope,
    m1Subset,
    deck,
    currentIndex,
    sessionScore,
    sessionAnswered,
    sessionMissedIds,
    sessionResults,
  ]);

  const startNewSession = (
    targetScope: QuizScope,
    length?: number,
    subset: Module1Subset = 'all'
  ) => {
    const nextDeck = buildBalancedDeck(
      questionBank,
      targetScope,
      progress.missedIds,
      length,
      subset
    );
    setScope(targetScope);
    setM1Subset(subset);
    setDeck(nextDeck);
    setCurrentIndex(0);
    setSelectedStepA(null);
    setSelectedStepB(null);
    setSubmitted(false);
    setSessionScore(0);
    setSessionAnswered(0);
    setSessionMissedIds([]);
    setSessionResults([]);
    setPhase('active');
  };

  const handleSelectScopeTab = (nextScope: QuizScope) => {
    setScope(nextScope);
    setSelectedStepA(null);
    setSelectedStepB(null);
    setSubmitted(false);
    if (nextScope === 'errors') {
      startNewSession('errors');
    } else {
      setPhase('setup');
    }
  };

  const handleResumeSavedSession = () => {
    if (!savedSession) return;
    const restoredDeck = savedSession.deckIds
      .map((id) => questionMap.get(id))
      .filter((q): q is QuizQuestion => Boolean(q));
    if (restoredDeck.length === 0) {
      saveActiveQuizSession(null);
      setSavedSession(null);
      return;
    }
    setScope(savedSession.scope);
    setM1Subset(savedSession.m1Subset);
    setDeck(restoredDeck);
    setCurrentIndex(
      Math.min(savedSession.currentIndex, restoredDeck.length - 1)
    );
    setSessionScore(savedSession.sessionScore);
    setSessionAnswered(savedSession.sessionAnswered);
    setSessionMissedIds(savedSession.sessionMissedIds);
    setSessionResults(savedSession.sessionResults);
    setSelectedStepA(null);
    setSelectedStepB(null);
    setSubmitted(false);
    setPhase('active');
  };

  const currentQuestion = deck[currentIndex];
  const canSubmit = selectedStepA !== null && selectedStepB !== null && !submitted;

  const isStepACorrect =
    submitted && currentQuestion && selectedStepA === currentQuestion.correctStepA;
  const isStepBCorrect =
    submitted && currentQuestion && selectedStepB === currentQuestion.correctStepB;
  const isFullyCorrect = Boolean(isStepACorrect && isStepBCorrect);

  const handleValidate = () => {
    if (!currentQuestion || !canSubmit) return;
    const stepAOk = selectedStepA === currentQuestion.correctStepA;
    const stepBOk = selectedStepB === currentQuestion.correctStepB;
    const fullyOk = stepAOk && stepBOk;

    setSubmitted(true);
    setSessionAnswered((prev) => prev + 1);
    if (fullyOk) {
      setSessionScore((prev) => prev + 1);
    } else {
      setSessionMissedIds((prev) =>
        prev.includes(currentQuestion.id) ? prev : [...prev, currentQuestion.id]
      );
    }
    setSessionResults((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        moduleId: currentQuestion.moduleId,
        correct: fullyOk,
      },
    ]);
    onRecordResult(currentQuestion.id, fullyOk);
  };

  const handleNext = () => {
    if (currentIndex + 1 >= deck.length) {
      setPhase('complete');
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedStepA(null);
      setSelectedStepB(null);
      setSubmitted(false);
    }
  };

  const handleFullReset = () => {
    onResetProgress();
    setSavedSession(null);
    setPhase('setup');
  };

  const chapterBreakdown = useMemo(() => {
    return TAJWID_MODULES.map((mod) => {
      const items = sessionResults.filter((r) => r.moduleId === mod.id);
      const correct = items.filter((r) => r.correct).length;
      return {
        module: mod,
        total: items.length,
        correct,
        pct: items.length > 0 ? Math.round((correct / items.length) * 100) : 0,
      };
    }).filter((entry) => entry.total > 0);
  }, [sessionResults]);

  const activeModuleMeta = TAJWID_MODULES.find((m) => m.id === scope);
  const currentQuestionModule = currentQuestion
    ? TAJWID_MODULES.find((m) => m.id === currentQuestion.moduleId)
    : null;

  const canResumeThisScope =
    savedSession &&
    savedSession.scope === scope &&
    savedSession.deckIds.length > 0 &&
    savedSession.sessionAnswered < savedSession.deckIds.length;

  const renderChoiceButton = (
    option: QuizChoiceOption,
    selectedId: string | null,
    correctId: string,
    onSelect: (id: string) => void
  ) => {
    const isSelected = selectedId === option.id;
    const isCorrectOpt = option.id === correctId;

    let styleClasses =
      'bg-white dark:bg-[#0F172A] border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/80';

    if (submitted) {
      if (isCorrectOpt) {
        styleClasses =
          'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-600 dark:border-emerald-400 text-emerald-950 dark:text-emerald-200 font-semibold';
      } else if (isSelected && !isCorrectOpt) {
        styleClasses =
          'bg-rose-50 dark:bg-rose-950/60 border-rose-500 dark:border-rose-400 text-rose-950 dark:text-rose-200';
      } else {
        styleClasses =
          'bg-white dark:bg-[#0F172A] border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-600 opacity-60';
      }
    } else if (isSelected) {
      styleClasses =
        'bg-slate-900 dark:bg-emerald-400 border-slate-900 dark:border-emerald-400 text-white dark:text-slate-950 font-medium';
    }

    if (option.isArabicLetter) {
      return (
        <button
          key={option.id}
          type="button"
          disabled={submitted}
          onClick={() => onSelect(option.id)}
          className={`flex flex-col items-center justify-center gap-1 py-3 px-2 rounded-lg border text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-emerald-300 ${styleClasses}`}
        >
          <span className="font-arabic text-3xl leading-none">
            {option.label.ar.split(' ')[0]}
          </span>
          <span className="text-[11px] opacity-80">{option.label[lang]}</span>
        </button>
      );
    }

    return (
      <button
        key={option.id}
        type="button"
        disabled={submitted}
        onClick={() => onSelect(option.id)}
        className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border text-start text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-emerald-300 ${styleClasses}`}
      >
        <span className="leading-snug">{option.label[lang]}</span>
        {lang === 'fr' && option.arabicSub && (
          <span className="font-arabic text-base leading-none opacity-75 shrink-0">
            {option.arabicSub}
          </span>
        )}
      </button>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header & Multi-Module Scope Switcher */}
      <section className="space-y-5 pb-6 border-b border-slate-200 dark:border-slate-700/80">
        <div className="max-w-3xl space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
            <span>{t.kickerBank(questionBank.length)}</span>
            <span aria-hidden="true">·</span>
            <span>{t.kickerOffline}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
            {t.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed">
            {t.intro}
          </p>
        </div>

        {/* Scope Selector Tabs */}
        <div
          role="tablist"
          aria-label={t.title}
          className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-[#1E293B] rounded-lg border border-slate-200 dark:border-slate-700/80"
        >
          {TAJWID_MODULES.map((mod) => {
            const active = scope === mod.id;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectScopeTab(mod.id)}
                className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-slate-200 ${
                  active
                    ? 'bg-white dark:bg-[#0F172A] text-slate-950 dark:text-[#F8FAFC] shadow-xs font-semibold'
                    : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-[#F8FAFC]'
                }`}
              >
                <span className="opacity-65 me-1">{mod.number}.</span>
                <span>{mod.title[lang]}</span>
                <span className="opacity-65 ms-1">({mod.questionCount})</span>
              </button>
            );
          })}

          <button
            type="button"
            role="tab"
            aria-selected={scope === 'mock-exam'}
            onClick={() => handleSelectScopeTab('mock-exam')}
            className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-slate-200 ${
              scope === 'mock-exam'
                ? 'bg-slate-900 dark:bg-emerald-400 text-white dark:text-slate-950 shadow-xs font-semibold'
                : 'text-emerald-800 dark:text-emerald-300 hover:bg-white/70 dark:hover:bg-[#0F172A]/60'
            }`}
          >
            {t.scopeMockExam}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={scope === 'errors'}
            onClick={() => handleSelectScopeTab('errors')}
            className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-slate-200 ${
              scope === 'errors'
                ? 'bg-white dark:bg-[#0F172A] text-amber-900 dark:text-amber-300 shadow-xs font-semibold'
                : 'text-amber-800 dark:text-amber-300/90 hover:text-amber-950 dark:hover:text-amber-200'
            }`}
          >
            {t.scopeErrors(progress.missedIds.length)}
          </button>
        </div>
      </section>

      {/* =================================================================== */}
      {/* PHASE 1: PRE-START SESSION LENGTH SELECTOR                          */}
      {/* =================================================================== */}
      {phase === 'setup' && (
        <section className="space-y-6">
          {/* Resume unfinished offline session banner */}
          {canResumeThisScope && savedSession && (
            <div className="bg-emerald-50/70 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800/70 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-emerald-950 dark:text-emerald-200">
                  {t.resumeBannerTitle}
                </p>
                <p className="text-xs text-emerald-900/80 dark:text-emerald-300/90 tabular-nums">
                  {t.resumeBannerProgress(
                    savedSession.sessionAnswered,
                    savedSession.deckIds.length
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={handleResumeSavedSession}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white dark:text-slate-950 bg-emerald-800 dark:bg-emerald-400 rounded-lg hover:bg-emerald-900 dark:hover:bg-emerald-300 transition-colors whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.resumeBtn}</span>
              </button>
            </div>
          )}

          {scope === 'mock-exam' ? (
            <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/80 border-t-2 border-t-emerald-700 dark:border-t-emerald-400 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                  {UI_STRINGS[lang].memo.mockExamKicker}
                </p>
                <h2 className="font-display text-2xl font-semibold text-slate-950 dark:text-[#F8FAFC]">
                  {t.setupMockExamTitle}
                </h2>
                <p className="text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                  {t.setupMockExamDesc}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-slate-100 dark:border-slate-700/70">
                {TAJWID_MODULES.map((mod, i) => (
                  <div
                    key={mod.id}
                    className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#0F172A] border border-slate-200/80 dark:border-slate-700/80 space-y-1"
                  >
                    <p className="text-xs font-semibold text-slate-500 dark:text-[#94A3B8] tabular-nums">
                      {UI_STRINGS[lang].chapters.modulePrefix} {mod.number} ·{' '}
                      {i < 2 ? '8' : '7'} Q
                    </p>
                    <p className="text-xs font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      {mod.title[lang]}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => startNewSession('mock-exam', 30)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white dark:text-slate-950 bg-slate-900 dark:bg-emerald-400 rounded-lg hover:bg-slate-800 dark:hover:bg-emerald-300 transition-colors"
                >
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>{t.startMockExamBtn}</span>
                  <ArrowRight
                    className="w-4 h-4 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/80 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
                  {t.setupKicker}
                  {activeModuleMeta
                    ? ` · ${UI_STRINGS[lang].chapters.modulePrefix} ${activeModuleMeta.number}`
                    : ''}
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-950 dark:text-[#F8FAFC]">
                  {activeModuleMeta
                    ? activeModuleMeta.title[lang]
                    : t.setupChooseLength}
                </h2>
                <p className="text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                  {scope === 'noon-meem-sakinah'
                    ? t.setupModule1Sub
                    : t.setupModuleOtherSub(activeModuleMeta?.questionCount ?? 60)}
                </p>
              </div>

              {scope === 'noon-meem-sakinah' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    {
                      key: 'm1-10',
                      title: t.presetQuick10Title,
                      sub: t.presetQuick10Sub,
                      count: '10',
                      onClick: () =>
                        startNewSession('noon-meem-sakinah', 10, 'all'),
                    },
                    {
                      key: 'm1-25',
                      title: t.presetExam25Title,
                      sub: t.presetExam25Sub,
                      count: '25',
                      onClick: () =>
                        startNewSession('noon-meem-sakinah', 25, 'all'),
                    },
                    {
                      key: 'm1-100',
                      title: t.presetFull100Title,
                      sub: t.presetFull100Sub,
                      count: '100',
                      onClick: () =>
                        startNewSession('noon-meem-sakinah', 100, 'all'),
                    },
                    {
                      key: 'm1-meem-50',
                      title: t.presetMeem50Title,
                      sub: t.presetMeem50Sub,
                      count: '50',
                      onClick: () =>
                        startNewSession('noon-meem-sakinah', 50, 'meem'),
                    },
                    {
                      key: 'm1-noon-50',
                      title: t.presetNoon50Title,
                      sub: t.presetNoon50Sub,
                      count: '50',
                      onClick: () =>
                        startNewSession('noon-meem-sakinah', 50, 'noon'),
                    },
                  ].map((preset) => (
                    <button
                      key={preset.key}
                      type="button"
                      onClick={preset.onClick}
                      className="group text-start p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-[#0F172A] hover:bg-white dark:hover:bg-slate-800/90 hover:border-slate-400 dark:hover:border-emerald-400/70 transition-colors flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-emerald-300"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-2xl font-semibold tabular-nums text-slate-950 dark:text-emerald-300">
                            {preset.count}
                          </span>
                          <ArrowRight
                            className="w-4 h-4 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-emerald-300 transition-colors rtl:rotate-180"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                          {preset.title}
                        </p>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                        {preset.sub}
                      </p>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    {
                      key: 'mod-10',
                      title: t.presetQuick10Title,
                      sub: t.presetQuick10Sub,
                      count: '10',
                      onClick: () => startNewSession(scope, 10),
                    },
                    {
                      key: 'mod-25',
                      title: t.presetExam25Title,
                      sub: t.presetExam25Sub,
                      count: '25',
                      onClick: () => startNewSession(scope, 25),
                    },
                    {
                      key: 'mod-60',
                      title: t.presetFull60Title,
                      sub: t.presetFull60Sub,
                      count: '60',
                      onClick: () => startNewSession(scope, 60),
                    },
                  ].map((preset) => (
                    <button
                      key={preset.key}
                      type="button"
                      onClick={preset.onClick}
                      className="group text-start p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-[#0F172A] hover:bg-white dark:hover:bg-slate-800/90 hover:border-slate-400 dark:hover:border-emerald-400/70 transition-colors flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-emerald-300"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-2xl font-semibold tabular-nums text-slate-950 dark:text-emerald-300">
                            {preset.count}
                          </span>
                          <ArrowRight
                            className="w-4 h-4 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-emerald-300 transition-colors rtl:rotate-180"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                          {preset.title}
                        </p>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                        {preset.sub}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* =================================================================== */}
      {/* SCORE & CONTROLS BAR (active & complete phases)                     */}
      {/* =================================================================== */}
      {phase !== 'setup' && (
        <section className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/80 rounded-xl px-5 py-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
              <div className="flex items-baseline gap-1.5">
                <span className="text-slate-500 dark:text-[#94A3B8]">
                  {t.questionLabel}
                </span>
                <span className="font-semibold text-slate-950 dark:text-[#F8FAFC] tabular-nums">
                  {deck.length > 0
                    ? `${Math.min(currentIndex + 1, deck.length)} / ${deck.length}`
                    : '0 / 0'}
                </span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-slate-500 dark:text-[#94A3B8]">
                  {t.sessionLabel}
                </span>
                <span className="font-semibold text-emerald-800 dark:text-emerald-300 tabular-nums">
                  {sessionScore} / {sessionAnswered}
                </span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-slate-500 dark:text-[#94A3B8]">
                  {t.savedTotalLabel}
                </span>
                <span className="font-semibold text-slate-900 dark:text-[#F8FAFC] tabular-nums">
                  {progress.totalCorrect} / {progress.totalAnswered}
                </span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-slate-500 dark:text-[#94A3B8]">
                  {t.streakLabel}
                </span>
                <span className="font-semibold text-slate-900 dark:text-[#F8FAFC] tabular-nums">
                  {progress.currentStreak}
                  {progress.bestStreak > 0 && (
                    <span className="text-slate-400 dark:text-slate-500 font-normal">
                      {' '}
                      ({t.bestRecord(progress.bestStreak)})
                    </span>
                  )}
                </span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-slate-500 dark:text-[#94A3B8]">
                  {t.toReviewLabel}
                </span>
                <span className="font-semibold text-amber-800 dark:text-amber-300 tabular-nums">
                  {progress.missedIds.length}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {scope !== 'errors' && (
                <button
                  type="button"
                  onClick={() => setPhase('setup')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-[#F8FAFC] transition-colors whitespace-nowrap"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.changeSessionBtn}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowHelper((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-[#F8FAFC] transition-colors whitespace-nowrap"
              >
                {showHelper ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.hideHelper}</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.showHelper}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() =>
                  startNewSession(
                    scope,
                    scope === 'errors' ? undefined : deck.length || 10,
                    m1Subset
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-[#F8FAFC] transition-colors whitespace-nowrap"
              >
                <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.shuffle}</span>
              </button>

              {progress.totalAnswered > 0 && (
                <button
                  type="button"
                  onClick={handleFullReset}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-[#94A3B8] hover:text-rose-700 dark:hover:text-rose-400 transition-colors whitespace-nowrap"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.resetProgress}</span>
                </button>
              )}
            </div>
          </div>

          {/* Clean thin progress bar */}
          {deck.length > 0 && (
            <div className="h-1.5 w-full bg-slate-100 dark:bg-[#0F172A] rounded-full overflow-hidden">
              <div
                className="h-full bg-slate-900 dark:bg-emerald-400 transition-all duration-300"
                style={{
                  width: `${Math.round(
                    ((phase === 'complete' ? deck.length : sessionAnswered) /
                      deck.length) *
                      100
                  )}%`,
                }}
              />
            </div>
          )}
        </section>
      )}

      {/* =================================================================== */}
      {/* PHASE 2: EMPTY ERRORS STATE                                         */}
      {/* =================================================================== */}
      {phase === 'active' && deck.length === 0 && (
        <section className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/80 rounded-xl p-8 text-center space-y-4">
          <div className="max-w-md mx-auto space-y-2">
            <h2 className="font-display text-xl font-semibold text-slate-950 dark:text-[#F8FAFC]">
              {t.emptyErrorsTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-[#94A3B8]">
              {t.emptyErrorsBody}
            </p>
          </div>
          <button
            type="button"
            onClick={() => startNewSession('mock-exam', 30)}
            className="px-4 py-2 text-sm font-medium text-white dark:text-slate-950 bg-slate-900 dark:bg-emerald-400 rounded-lg hover:bg-slate-800 dark:hover:bg-emerald-300 transition-colors"
          >
            {t.startMockExamFallback}
          </button>
        </section>
      )}

      {/* =================================================================== */}
      {/* PHASE 3: SESSION COMPLETE + CHAPTER-BY-CHAPTER BREAKDOWN            */}
      {/* =================================================================== */}
      {phase === 'complete' && (
        <section className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/80 rounded-xl p-6 sm:p-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-700/80">
            <div className="space-y-1">
              <p className="text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
                {t.sessionCompleteKicker}
                {scope === 'mock-exam' ? ` · ${t.scopeMockExam}` : ''}
              </p>
              <h2 className="font-display text-2xl font-semibold text-slate-950 dark:text-[#F8FAFC] tabular-nums">
                {t.sessionResult(sessionScore, deck.length)}{' '}
                <span className="text-base font-normal text-slate-500 dark:text-[#94A3B8]">
                  (
                  {deck.length > 0
                    ? Math.round((sessionScore / deck.length) * 100)
                    : 0}
                  %)
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {progress.missedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => startNewSession('errors')}
                  className="px-4 py-2 text-xs font-medium text-amber-950 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-700 rounded-lg hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors"
                >
                  {t.reviewMyErrorsBtn(progress.missedIds.length)}
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  startNewSession(
                    scope,
                    scope === 'errors' ? undefined : deck.length,
                    m1Subset
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white dark:text-slate-950 bg-slate-900 dark:bg-emerald-400 rounded-lg hover:bg-slate-800 dark:hover:bg-emerald-300 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.newSeriesBtn}</span>
              </button>
            </div>
          </div>

          {/* Detailed Chapter-by-Chapter Breakdown */}
          {chapterBreakdown.length > 0 && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-[#F8FAFC]">
                  {t.chapterBreakdownTitle}
                </h3>
                <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
                  {t.chapterBreakdownSub}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {chapterBreakdown.map(({ module: mod, total, correct, pct }) => {
                  const barColor =
                    pct >= 80
                      ? 'bg-emerald-600 dark:bg-emerald-400'
                      : pct >= 50
                      ? 'bg-amber-500 dark:bg-amber-400'
                      : 'bg-rose-600 dark:bg-rose-400';
                  const scoreText =
                    pct >= 80
                      ? 'text-emerald-800 dark:text-emerald-300'
                      : pct >= 50
                      ? 'text-amber-800 dark:text-amber-300'
                      : 'text-rose-700 dark:text-rose-300';
                  return (
                    <div
                      key={mod.id}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-[#0F172A] space-y-2.5"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-slate-500 dark:text-[#94A3B8] tabular-nums">
                            {UI_STRINGS[lang].chapters.modulePrefix} {mod.number}
                          </p>
                          <p className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC] truncate">
                            {mod.title[lang]}
                          </p>
                        </div>
                        <div className="text-end shrink-0 tabular-nums">
                          <span className={`text-sm font-bold ${scoreText}`}>
                            {correct} / {total}
                          </span>
                          <span className="text-xs text-slate-500 dark:text-[#94A3B8] ms-1.5">
                            ({pct}%)
                          </span>
                        </div>
                      </div>
                      <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${barColor} transition-all duration-300`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Missed Items Review List */}
          {sessionMissedIds.length > 0 ? (
            <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-700/70">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                  {t.pointsToReview(sessionMissedIds.length)}
                </h3>
                {progress.missedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearMissed}
                    className="text-xs text-slate-500 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC] underline underline-offset-4"
                  >
                    {t.clearErrorsTracking}
                  </button>
                )}
              </div>
              <div className="divide-y divide-slate-200 dark:divide-slate-700/80 border border-slate-200 dark:border-slate-700/80 rounded-lg">
                {sessionMissedIds.map((id) => {
                  const q = questionMap.get(id);
                  if (!q) return null;
                  const stepALabel = findQuizOptionLabel(
                    q.stepAGroup,
                    q.correctStepA
                  )[lang];
                  const stepBLabel = findQuizOptionLabel(
                    q.stepBGroup,
                    q.correctStepB
                  )[lang];
                  return (
                    <div
                      key={q.id}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-baseline gap-3">
                          <span className="font-arabic text-2xl text-slate-950 dark:text-[#F8FAFC]">
                            {q.arabic}
                          </span>
                          {lang === 'fr' && (
                            <span className="text-xs text-slate-500 dark:text-[#94A3B8]">
                              {q.transliteration}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-700 dark:text-slate-300">
                          <strong className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                            {stepALabel}
                          </strong>{' '}
                          · {stepBLabel}
                        </p>
                      </div>
                      {q.explorerLink && (
                        <button
                          type="button"
                          onClick={() =>
                            onInspectLetter(
                              q.explorerLink!.context,
                              q.explorerLink!.letter
                            )
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-[#F8FAFC] whitespace-nowrap shrink-0"
                        >
                          <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.seeInExplorer}</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <p className="text-sm text-emerald-800 dark:text-emerald-300 font-medium">
              {t.perfectSessionMsg}
            </p>
          )}
        </section>
      )}

      {/* =================================================================== */}
      {/* PHASE 2: ACTIVE QUESTION CARD                                       */}
      {/* =================================================================== */}
      {phase === 'active' && currentQuestion && (
        <article className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/80 rounded-xl overflow-hidden">
          {/* Quranic Example Display */}
          <div className="px-6 py-8 sm:px-10 sm:py-9 text-center border-b border-slate-200 dark:border-slate-700/80 bg-[#FCFDFE] dark:bg-[#162033] space-y-3">
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
              {currentQuestionModule && (
                <span>
                  {UI_STRINGS[lang].chapters.modulePrefix}{' '}
                  {currentQuestionModule.number} ·{' '}
                  {currentQuestionModule.title[lang]}
                </span>
              )}
              {(showHelper || submitted) && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{currentQuestion.surahRef[lang]}</span>
                </>
              )}
            </div>

            <p
              dir="rtl"
              className="font-arabic text-4xl sm:text-5xl text-slate-950 dark:text-[#F8FAFC] leading-[1.85] py-1"
            >
              {currentQuestion.arabic}
            </p>

            {currentQuestion.focusLabel && (
              <p className="text-xs sm:text-sm font-medium text-emerald-900 dark:text-emerald-300">
                {currentQuestion.focusLabel[lang]}
              </p>
            )}

            {showHelper ? (
              <div className="space-y-0.5 text-sm text-slate-600 dark:text-[#94A3B8]">
                {lang === 'fr' && (
                  <p className="font-medium text-slate-800 dark:text-slate-200">
                    {currentQuestion.transliteration}
                  </p>
                )}
                <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
                  {lang === 'fr'
                    ? `« ${currentQuestion.translation.fr} »`
                    : currentQuestion.translation.ar}
                </p>
              </div>
            ) : (
              <p className="text-xs text-slate-400 dark:text-slate-500">
                {t.observePrompt}
              </p>
            )}
          </div>

          {/* Two-Step Interactive Form */}
          <div className="p-6 sm:p-8 space-y-8">
            {/* Step A */}
            <fieldset className="space-y-4">
              <legend className="text-sm font-semibold text-slate-950 dark:text-[#F8FAFC]">
                {QUIZ_STEP_PROMPTS[currentQuestion.stepAGroup][lang]}
              </legend>

              {currentQuestion.stepAGroup === 'm1_rules' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Noon group */}
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
                      {t.noonGroupLabel}
                    </p>
                    <div className="space-y-2">
                      {QUIZ_OPTION_GROUPS.m1_rules
                        .filter((o) => o.group === 'noon')
                        .map((opt) =>
                          renderChoiceButton(
                            opt,
                            selectedStepA,
                            currentQuestion.correctStepA,
                            setSelectedStepA
                          )
                        )}
                    </div>
                  </div>
                  {/* Meem group */}
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
                      {t.meemGroupLabel}
                    </p>
                    <div className="space-y-2">
                      {QUIZ_OPTION_GROUPS.m1_rules
                        .filter((o) => o.group === 'meem')
                        .map((opt) =>
                          renderChoiceButton(
                            opt,
                            selectedStepA,
                            currentQuestion.correctStepA,
                            setSelectedStepA
                          )
                        )}
                    </div>
                  </div>
                </div>
              ) : currentQuestion.stepAGroup === 'm2_letters' ? (
                <div
                  dir="rtl"
                  className="grid grid-cols-5 gap-2.5 max-w-2xl"
                >
                  {QUIZ_OPTION_GROUPS.m2_letters.map((opt) =>
                    renderChoiceButton(
                      opt,
                      selectedStepA,
                      currentQuestion.correctStepA,
                      setSelectedStepA
                    )
                  )}
                </div>
              ) : (
                <div
                  className={`grid grid-cols-1 ${
                    currentQuestion.stepAGroup === 'm3_types'
                      ? 'sm:grid-cols-2 lg:grid-cols-3'
                      : currentQuestion.stepAGroup === 'm4_target'
                      ? 'sm:grid-cols-3'
                      : 'sm:grid-cols-2'
                  } gap-2.5`}
                >
                  {QUIZ_OPTION_GROUPS[currentQuestion.stepAGroup].map((opt) =>
                    renderChoiceButton(
                      opt,
                      selectedStepA,
                      currentQuestion.correctStepA,
                      setSelectedStepA
                    )
                  )}
                </div>
              )}
            </fieldset>

            {/* Step B */}
            <fieldset className="space-y-3 pt-6 border-t border-slate-100 dark:border-slate-700/70">
              <legend className="text-sm font-semibold text-slate-950 dark:text-[#F8FAFC]">
                {QUIZ_STEP_PROMPTS[currentQuestion.stepBGroup][lang]}
              </legend>
              <div
                className={`grid grid-cols-1 ${
                  currentQuestion.stepBGroup === 'm2_degree'
                    ? 'sm:grid-cols-3'
                    : 'sm:grid-cols-2'
                } gap-3`}
              >
                {QUIZ_OPTION_GROUPS[currentQuestion.stepBGroup].map((opt) =>
                  renderChoiceButton(
                    opt,
                    selectedStepB,
                    currentQuestion.correctStepB,
                    setSelectedStepB
                  )
                )}
              </div>
            </fieldset>

            {/* Validate Action or Immediate Pedagogical Feedback */}
            {!submitted ? (
              <div className="pt-2 flex items-center justify-between gap-4">
                <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
                  {selectedStepA === null || selectedStepB === null
                    ? t.selectBothHint
                    : t.readyToVerifyHint}
                </p>
                <button
                  type="button"
                  disabled={!canSubmit}
                  onClick={handleValidate}
                  className="px-5 py-2.5 text-sm font-medium text-white dark:text-slate-950 bg-slate-900 dark:bg-emerald-400 rounded-lg hover:bg-slate-800 dark:hover:bg-emerald-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
                >
                  {t.validateBtn}
                </button>
              </div>
            ) : (
              <div
                className={`p-5 rounded-xl border space-y-4 ${
                  isFullyCorrect
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800/70'
                    : 'bg-amber-50/70 dark:bg-amber-950/35 border-amber-300 dark:border-amber-700/70'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    {isFullyCorrect ? (
                      <CheckCircle2
                        className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : isStepACorrect || isStepBCorrect ? (
                      <AlertCircle
                        className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="w-5 h-5 text-rose-700 dark:text-rose-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <div className="space-y-1">
                      <p
                        className={`text-sm font-semibold ${
                          isFullyCorrect
                            ? 'text-emerald-950 dark:text-emerald-200'
                            : 'text-slate-950 dark:text-[#F8FAFC]'
                        }`}
                      >
                        {isFullyCorrect
                          ? t.verdictExact
                          : isStepACorrect || isStepBCorrect
                          ? t.verdictPartial
                          : t.verdictWrong}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-700 dark:text-slate-300">
                        <span>
                          {t.feedbackStepAPrefix}{' '}
                          <strong
                            className={`font-semibold ${
                              RULE_THEMES[currentQuestion.colorFamily].textStrong
                            }`}
                          >
                            {
                              findQuizOptionLabel(
                                currentQuestion.stepAGroup,
                                currentQuestion.correctStepA
                              )[lang]
                            }
                          </strong>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {t.feedbackStepBPrefix}{' '}
                          <strong className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                            {
                              findQuizOptionLabel(
                                currentQuestion.stepBGroup,
                                currentQuestion.correctStepB
                              )[lang]
                            }
                          </strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  {currentQuestion.explorerLink && (
                    <button
                      type="button"
                      onClick={() =>
                        onInspectLetter(
                          currentQuestion.explorerLink!.context,
                          currentQuestion.explorerLink!.letter
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-800 dark:text-[#F8FAFC] bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 rounded-md hover:border-slate-400 dark:hover:border-slate-500 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {t.exploreChar(currentQuestion.explorerLink.letter)}
                      </span>
                    </button>
                  )}
                </div>

                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  {currentQuestion.explanation[lang]}
                </p>

                {currentQuestion.specialNote && (
                  <p className="text-xs text-slate-700 dark:text-slate-300 pt-2 border-t border-black/10 dark:border-white/10">
                    <strong className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      {t.notePrefix}{' '}
                    </strong>
                    {currentQuestion.specialNote[lang]}
                  </p>
                )}

                <div className="pt-1 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white dark:text-slate-950 bg-slate-900 dark:bg-emerald-400 rounded-lg hover:bg-slate-800 dark:hover:bg-emerald-300 transition-colors whitespace-nowrap"
                  >
                    <span>
                      {currentIndex + 1 >= deck.length
                        ? t.seeSummaryBtn
                        : t.nextQuestionBtn}
                    </span>
                    <ArrowRight
                      className="w-4 h-4 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            )}
          </div>
        </article>
      )}
    </div>
  );
}
