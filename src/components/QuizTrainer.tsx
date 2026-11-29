import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { UI_STRINGS } from '../data/i18n';
import { QUIZ_RULE_OPTIONS, RULE_THEMES } from '../data/tajwidModules';
import {
  ContextType,
  Language,
  QuizQuestion,
  QuizRuleId,
} from '../types/tajwid';
import {
  loadActiveQuizSession,
  saveActiveQuizSession,
  StoredProgress,
} from '../utils/offlineStorage';

export type QuizMode = 'all' | 'noon' | 'meem' | 'errors';

interface QuizTrainerProps {
  lang: Language;
  questionBank: QuizQuestion[];
  progress: StoredProgress;
  onRecordResult: (questionId: string, isFullyCorrect: boolean) => void;
  onClearMissed: () => void;
  onResetProgress: () => void;
  onInspectLetter: (context: ContextType, letterChar: string) => void;
  initialMode?: QuizMode;
  forceFreshMode?: boolean;
}

function shuffleQuestions(list: QuizQuestion[]): QuizQuestion[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildDeckForMode(
  questionBank: QuizQuestion[],
  targetMode: QuizMode,
  currentMissed: string[]
): QuizQuestion[] {
  let filtered: QuizQuestion[] = questionBank;
  if (targetMode === 'noon') {
    filtered = questionBank.filter((q) => q.context === 'noon');
  } else if (targetMode === 'meem') {
    filtered = questionBank.filter((q) => q.context === 'meem');
  } else if (targetMode === 'errors') {
    filtered = questionBank.filter((q) => currentMissed.includes(q.id));
  }
  return shuffleQuestions(filtered);
}

interface InitialQuizState {
  mode: QuizMode;
  deck: QuizQuestion[];
  currentIndex: number;
  sessionScore: number;
  sessionAnswered: number;
  sessionMissed: QuizQuestion[];
}

function computeInitialQuizState(
  questionBank: QuizQuestion[],
  missedIds: string[],
  initialMode: QuizMode,
  forceFreshMode: boolean
): InitialQuizState {
  if (!forceFreshMode) {
    const saved = loadActiveQuizSession();
    if (
      saved &&
      saved.deckIds.length > 0 &&
      saved.currentIndex < saved.deckIds.length
    ) {
      const byId = new Map(questionBank.map((q) => [q.id, q]));
      const restoredDeck = saved.deckIds
        .map((id) => byId.get(id))
        .filter((q): q is QuizQuestion => Boolean(q));
      if (restoredDeck.length > 0) {
        const restoredMissed = saved.sessionMissedIds
          .map((id) => byId.get(id))
          .filter((q): q is QuizQuestion => Boolean(q));
        return {
          mode: saved.mode,
          deck: restoredDeck,
          currentIndex: Math.min(saved.currentIndex, restoredDeck.length - 1),
          sessionScore: saved.sessionScore,
          sessionAnswered: saved.sessionAnswered,
          sessionMissed: restoredMissed,
        };
      }
    }
  }

  return {
    mode: initialMode,
    deck: buildDeckForMode(questionBank, initialMode, missedIds),
    currentIndex: 0,
    sessionScore: 0,
    sessionAnswered: 0,
    sessionMissed: [],
  };
}

export function QuizTrainer({
  lang,
  questionBank,
  progress,
  onRecordResult,
  onClearMissed,
  onResetProgress,
  onInspectLetter,
  initialMode = 'all',
  forceFreshMode = false,
}: QuizTrainerProps) {
  const { missedIds } = progress;
  const t = UI_STRINGS[lang].quiz;

  const initialState = useMemo(
    () =>
      computeInitialQuizState(
        questionBank,
        missedIds,
        initialMode,
        forceFreshMode
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const [mode, setMode] = useState<QuizMode>(initialState.mode);
  const [deck, setDeck] = useState<QuizQuestion[]>(initialState.deck);
  const [currentIndex, setCurrentIndex] = useState(initialState.currentIndex);
  const [selectedRule, setSelectedRule] = useState<QuizRuleId | null>(null);
  const [selectedGhunna, setSelectedGhunna] = useState<boolean | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [showHelperText, setShowHelperText] = useState(true);

  const [sessionScore, setSessionScore] = useState(initialState.sessionScore);
  const [sessionAnswered, setSessionAnswered] = useState(
    initialState.sessionAnswered
  );
  const [sessionMissed, setSessionMissed] = useState<QuizQuestion[]>(
    initialState.sessionMissed
  );
  const [sessionComplete, setSessionComplete] = useState(false);

  useEffect(() => {
    if (sessionComplete || deck.length === 0) {
      saveActiveQuizSession(null);
      return;
    }
    saveActiveQuizSession({
      mode,
      deckIds: deck.map((q) => q.id),
      currentIndex,
      sessionScore,
      sessionAnswered,
      sessionMissedIds: sessionMissed.map((q) => q.id),
    });
  }, [
    mode,
    deck,
    currentIndex,
    sessionScore,
    sessionAnswered,
    sessionMissed,
    sessionComplete,
  ]);

  const startSession = (targetMode: QuizMode) => {
    const nextDeck = buildDeckForMode(questionBank, targetMode, missedIds);
    setMode(targetMode);
    setDeck(nextDeck);
    setCurrentIndex(0);
    setSelectedRule(null);
    setSelectedGhunna(null);
    setSubmitted(false);
    setSessionScore(0);
    setSessionAnswered(0);
    setSessionMissed([]);
    setSessionComplete(false);
  };

  const currentQuestion = deck[currentIndex];

  const noonCount = useMemo(
    () => questionBank.filter((q) => q.context === 'noon').length,
    [questionBank]
  );
  const meemCount = useMemo(
    () => questionBank.filter((q) => q.context === 'meem').length,
    [questionBank]
  );

  const noonOptions = useMemo(
    () => QUIZ_RULE_OPTIONS.filter((o) => o.context === 'noon'),
    []
  );
  const meemOptions = useMemo(
    () => QUIZ_RULE_OPTIONS.filter((o) => o.context === 'meem'),
    []
  );

  const handleValidate = () => {
    if (!currentQuestion || selectedRule === null || selectedGhunna === null) {
      return;
    }

    const ruleOk = selectedRule === currentQuestion.correctRuleId;
    const ghunnaOk = selectedGhunna === currentQuestion.hasGhunna;
    const isFullyCorrect = ruleOk && ghunnaOk;

    setSubmitted(true);
    setSessionAnswered((prev) => prev + 1);
    if (isFullyCorrect) {
      setSessionScore((prev) => prev + 1);
    } else {
      setSessionMissed((prev) =>
        prev.some((item) => item.id === currentQuestion.id)
          ? prev
          : [...prev, currentQuestion]
      );
    }
    onRecordResult(currentQuestion.id, isFullyCorrect);
  };

  const handleNext = () => {
    if (currentIndex + 1 >= deck.length) {
      setSessionComplete(true);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedRule(null);
    setSelectedGhunna(null);
    setSubmitted(false);
  };

  const ruleIsCorrect =
    submitted && currentQuestion && selectedRule === currentQuestion.correctRuleId;
  const ghunnaIsCorrect =
    submitted && currentQuestion && selectedGhunna === currentQuestion.hasGhunna;
  const fullyCorrect = Boolean(ruleIsCorrect && ghunnaIsCorrect);

  const correctOption = currentQuestion
    ? QUIZ_RULE_OPTIONS.find((o) => o.id === currentQuestion.correctRuleId)
    : null;
  const correctTheme = currentQuestion
    ? RULE_THEMES[currentQuestion.correctFamily]
    : RULE_THEMES.izhar;

  const renderRuleButtons = (options: typeof noonOptions) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {options.map((option) => {
        const isSelected = selectedRule === option.id;
        const isCorrectOpt =
          submitted && currentQuestion.correctRuleId === option.id;
        const isWrongChoice = submitted && isSelected && !isCorrectOpt;

        let btnStyle =
          'bg-white dark:bg-[#0F172A] border-slate-200 dark:border-slate-700 text-slate-800 dark:text-[#F8FAFC] hover:border-slate-400 dark:hover:border-slate-500';
        if (isCorrectOpt) {
          btnStyle =
            'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600 dark:border-emerald-400 text-emerald-950 dark:text-emerald-200 ring-1 ring-emerald-600 dark:ring-emerald-400';
        } else if (isWrongChoice) {
          btnStyle =
            'bg-rose-50 dark:bg-rose-950/45 border-rose-500 dark:border-rose-400 text-rose-950 dark:text-rose-200 ring-1 ring-rose-500 dark:ring-rose-400';
        } else if (isSelected) {
          btnStyle =
            'bg-slate-900 dark:bg-emerald-400 border-slate-900 dark:border-emerald-400 text-white dark:text-slate-950';
        }

        return (
          <button
            key={option.id}
            type="button"
            onClick={() => setSelectedRule(option.id)}
            className={`min-h-[44px] px-3.5 py-2.5 rounded-lg border text-start transition-colors duration-150 flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-slate-200 ${btnStyle}`}
          >
            <span className="text-sm font-medium whitespace-nowrap truncate">
              {option.label[lang]}
            </span>
            {lang === 'fr' && (
              <span
                className={`font-arabic text-base leading-none shrink-0 ${
                  isSelected && !submitted
                    ? 'text-slate-300 dark:text-slate-800'
                    : 'text-slate-500 dark:text-[#94A3B8]'
                }`}
              >
                {option.arabicLabel}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Header & Quiz Mode Bar */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-700/80">
        <div className="max-w-2xl space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
            <span>{UI_STRINGS[lang].chapters.modulePrefix} 01</span>
            <span aria-hidden="true">·</span>
            <span>{t.kickerBank(questionBank.length)}</span>
            <span aria-hidden="true">·</span>
            <span>{t.kickerOffline}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950 dark:text-[#F8FAFC] text-balance">
            {t.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed">
            {t.intro}
          </p>
        </div>

        {/* Mode Segmented Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label={t.title}
            className="inline-flex flex-wrap items-center p-1 bg-slate-100 dark:bg-[#1E293B] rounded-lg border border-slate-200 dark:border-slate-700"
          >
            {(
              [
                { id: 'all', label: t.modeAll(questionBank.length) },
                { id: 'noon', label: t.modeNoon(noonCount) },
                { id: 'meem', label: t.modeMeem(meemCount) },
                { id: 'errors', label: t.modeErrors(missedIds.length) },
              ] as const
            ).map((item) => {
              const active = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => startSession(item.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-slate-200 ${
                    active
                      ? 'bg-white dark:bg-[#0F172A] text-slate-950 dark:text-[#F8FAFC] shadow-xs'
                      : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clean Unboxed Score & Saved Progress Strip (Tabular Numerals) */}
      <div className="flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8]">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 tabular-nums">
          <span>
            {t.questionLabel}{' '}
            <strong className="font-semibold text-slate-950 dark:text-[#F8FAFC]">
              {deck.length > 0
                ? `${Math.min(currentIndex + 1, deck.length)} / ${deck.length}`
                : '0 / 0'}
            </strong>
          </span>
          <span
            aria-hidden="true"
            className="text-slate-300 dark:text-slate-600"
          >
            ·
          </span>
          <span>
            {t.sessionLabel}{' '}
            <strong className="font-semibold text-slate-950 dark:text-[#F8FAFC]">
              {sessionScore} / {sessionAnswered}
            </strong>
          </span>
          <span
            aria-hidden="true"
            className="text-slate-300 dark:text-slate-600"
          >
            ·
          </span>
          <span>
            {t.savedTotalLabel}{' '}
            <strong className="font-semibold text-slate-950 dark:text-[#F8FAFC]">
              {progress.totalCorrect} / {progress.totalAnswered}
            </strong>
          </span>
          <span
            aria-hidden="true"
            className="text-slate-300 dark:text-slate-600"
          >
            ·
          </span>
          <span>
            {t.streakLabel}{' '}
            <strong className="font-semibold text-slate-950 dark:text-[#F8FAFC]">
              {progress.currentStreak}
            </strong>
            {progress.bestStreak > 0 && (
              <span className="text-slate-400 dark:text-slate-500">
                {' '}
                ({t.bestRecord(progress.bestStreak)})
              </span>
            )}
          </span>
          <span
            aria-hidden="true"
            className="text-slate-300 dark:text-slate-600"
          >
            ·
          </span>
          <span>
            {t.toReviewLabel}{' '}
            <strong className="font-semibold text-slate-950 dark:text-[#F8FAFC]">
              {missedIds.length}
            </strong>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowHelperText((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
          >
            {showHelperText ? (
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
            onClick={() => startSession(mode)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
          >
            <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.shuffle}</span>
          </button>

          {progress.totalAnswered > 0 && (
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                startSession('all');
              }}
              className="text-xs font-medium text-slate-500 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-[#F8FAFC] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.resetProgress}
            </button>
          )}
        </div>
      </div>

      {/* Thin Progress Line */}
      {deck.length > 0 && (
        <div
          aria-hidden="true"
          className="h-1 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden"
        >
          <div
            className="h-full bg-slate-900 dark:bg-emerald-400 transition-transform duration-300 origin-left rtl:origin-right"
            style={{
              transform: `scaleX(${
                sessionComplete
                  ? 1
                  : (currentIndex + (submitted ? 1 : 0)) / deck.length
              })`,
            }}
          />
        </div>
      )}

      {/* Empty State for "Erreurs" Mode */}
      {deck.length === 0 ? (
        <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/80 rounded-xl p-10 text-center space-y-4">
          <CheckCircle2
            className="w-9 h-9 text-emerald-700 dark:text-emerald-400 mx-auto"
            aria-hidden="true"
          />
          <div className="space-y-1 max-w-md mx-auto">
            <h2 className="font-display text-xl font-semibold text-slate-950 dark:text-[#F8FAFC]">
              {t.emptyErrorsTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-[#94A3B8]">
              {t.emptyErrorsBody}
            </p>
          </div>
          <button
            type="button"
            onClick={() => startSession('all')}
            className="px-4 py-2 text-sm font-medium text-white dark:text-slate-950 bg-slate-900 dark:bg-emerald-400 rounded-lg hover:bg-slate-800 dark:hover:bg-emerald-300 transition-colors"
          >
            {t.startFullSeries}
          </button>
        </div>
      ) : sessionComplete ? (
        /* Session Completion Summary */
        <section className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/80 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-700/80">
            <div className="space-y-1">
              <p className="text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
                {t.sessionCompleteKicker}
              </p>
              <h2 className="font-display text-2xl font-semibold text-slate-950 dark:text-[#F8FAFC]">
                {t.sessionResult(sessionScore, deck.length)} (
                <span className="tabular-nums">
                  {Math.round((sessionScore / deck.length) * 100)}%
                </span>
                )
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {missedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => startSession('errors')}
                  className="px-4 py-2 text-sm font-medium text-white dark:text-slate-950 bg-slate-900 dark:bg-emerald-400 rounded-lg hover:bg-slate-800 dark:hover:bg-emerald-300 transition-colors whitespace-nowrap shrink-0"
                >
                  {t.reviewMyErrorsBtn(missedIds.length)}
                </button>
              )}
              <button
                type="button"
                onClick={() => startSession('all')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-800 dark:text-[#F8FAFC] bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{t.newSeriesBtn}</span>
              </button>
            </div>
          </div>

          {sessionMissed.length > 0 ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                  {t.pointsToReview(sessionMissed.length)}
                </h3>
                <button
                  type="button"
                  onClick={onClearMissed}
                  className="text-xs font-medium text-slate-500 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC] underline underline-offset-4"
                >
                  {t.clearErrorsTracking}
                </button>
              </div>
              <div className="divide-y divide-slate-200 dark:divide-slate-700/80 border border-slate-200 dark:border-slate-700/80 rounded-lg">
                {sessionMissed.map((item) => {
                  const opt = QUIZ_RULE_OPTIONS.find(
                    (o) => o.id === item.correctRuleId
                  );
                  const th = RULE_THEMES[item.correctFamily];
                  return (
                    <div
                      key={item.id}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-baseline gap-3">
                          <span className="font-arabic text-2xl text-slate-950 dark:text-[#F8FAFC]">
                            {item.arabic}
                          </span>
                          <span className="text-xs text-slate-500 dark:text-[#94A3B8]">
                            {item.surahRef[lang]}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
                          <strong className={`font-semibold ${th.textStrong}`}>
                            {opt?.label[lang]}
                          </strong>{' '}
                          ·{' '}
                          {item.hasGhunna
                            ? t.ghunna2Beats
                            : t.noProlongedGhunna}{' '}
                          · {t.feedbackLetterPrefix} {item.targetLetter} (
                          {item.targetLetterName[lang]})
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onInspectLetter(item.context, item.targetLetter)
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-[#F8FAFC] whitespace-nowrap shrink-0"
                      >
                        <span>{t.seeInExplorer}</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 rtl:-scale-x-100"
                          aria-hidden="true"
                        />
                      </button>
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
      ) : (
        /* Active Question Workspace */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Quranic Verse Prompt */}
          <section className="lg:col-span-5 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/80 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-[#94A3B8]">
              <span>
                {showHelperText || submitted
                  ? currentQuestion.surahRef[lang]
                  : ''}
              </span>
              {submitted && (
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  {currentQuestion.sourceForm[lang]}
                </span>
              )}
            </div>

            <div className="py-6 text-center space-y-4">
              <p className="font-arabic text-4xl sm:text-5xl text-slate-950 dark:text-[#F8FAFC]">
                {currentQuestion.arabic}
              </p>

              {lang === 'fr' && (showHelperText || submitted) && (
                <div className="space-y-1 pt-2">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    {currentQuestion.transliteration}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
                    « {currentQuestion.translation.fr} »
                  </p>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-700/70 text-xs text-slate-500 dark:text-[#94A3B8] flex items-center justify-between gap-3">
              <span>{t.observePrompt}</span>
              {submitted && (
                <button
                  type="button"
                  onClick={() =>
                    onInspectLetter(
                      currentQuestion.context,
                      currentQuestion.targetLetter
                    )
                  }
                  className="inline-flex items-center gap-1 font-semibold text-slate-800 dark:text-emerald-300 hover:text-slate-950 dark:hover:text-emerald-200 underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  <span>{t.exploreChar(currentQuestion.targetLetter)}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                </button>
              )}
            </div>
          </section>

          {/* Dual-Step Answer Controls + Pedagogical Correction */}
          <section className="lg:col-span-7 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/80 rounded-xl p-6 space-y-6">
            {/* Step A: Rule Name */}
            <fieldset disabled={submitted} className="space-y-4">
              <legend className="text-sm font-semibold text-slate-950 dark:text-[#F8FAFC]">
                {t.stepALegend}
              </legend>

              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
                    {t.noonGroupLabel}
                  </p>
                  {renderRuleButtons(noonOptions)}
                </div>

                <div className="space-y-2 pt-1">
                  <p className="text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
                    {t.meemGroupLabel}
                  </p>
                  {renderRuleButtons(meemOptions)}
                </div>
              </div>
            </fieldset>

            {/* Step B: Ghunna (2 temps) */}
            <fieldset
              disabled={submitted}
              className="pt-5 border-t border-slate-200 dark:border-slate-700/80 space-y-3"
            >
              <legend className="text-sm font-semibold text-slate-950 dark:text-[#F8FAFC]">
                {t.stepBLegend}
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { value: true, label: t.ghunnaYesOption },
                  { value: false, label: t.ghunnaNoOption },
                ].map((choice) => {
                  const isSelected = selectedGhunna === choice.value;
                  const isCorrectChoice =
                    submitted && currentQuestion.hasGhunna === choice.value;
                  const isWrongChoice =
                    submitted && isSelected && !isCorrectChoice;

                  let btnStyle =
                    'bg-white dark:bg-[#0F172A] border-slate-200 dark:border-slate-700 text-slate-800 dark:text-[#F8FAFC] hover:border-slate-400 dark:hover:border-slate-500';
                  if (isCorrectChoice) {
                    btnStyle =
                      'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600 dark:border-emerald-400 text-emerald-950 dark:text-emerald-200 ring-1 ring-emerald-600 dark:ring-emerald-400';
                  } else if (isWrongChoice) {
                    btnStyle =
                      'bg-rose-50 dark:bg-rose-950/45 border-rose-500 dark:border-rose-400 text-rose-950 dark:text-rose-200 ring-1 ring-rose-500 dark:ring-rose-400';
                  } else if (isSelected) {
                    btnStyle =
                      'bg-slate-900 dark:bg-emerald-400 border-slate-900 dark:border-emerald-400 text-white dark:text-slate-950';
                  }

                  return (
                    <button
                      key={String(choice.value)}
                      type="button"
                      onClick={() => setSelectedGhunna(choice.value)}
                      className={`min-h-[44px] px-4 py-2.5 rounded-lg border text-sm font-medium text-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-slate-200 ${btnStyle}`}
                    >
                      {choice.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Validate Button OR Pedagogical Feedback */}
            {!submitted ? (
              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
                  {selectedRule === null || selectedGhunna === null
                    ? t.selectBothHint
                    : t.readyToVerifyHint}
                </p>
                <button
                  type="button"
                  disabled={selectedRule === null || selectedGhunna === null}
                  onClick={handleValidate}
                  className="px-5 py-2.5 text-sm font-medium text-white dark:text-slate-950 bg-slate-900 dark:bg-emerald-400 rounded-lg hover:bg-slate-800 dark:hover:bg-emerald-300 disabled:bg-slate-300 dark:disabled:bg-slate-700 disabled:text-slate-500 dark:disabled:text-slate-400 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-emerald-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1E293B]"
                >
                  {t.validateBtn}
                </button>
              </div>
            ) : (
              <div
                aria-live="polite"
                className={`p-5 rounded-lg border space-y-4 ${
                  fullyCorrect
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800/70'
                    : 'bg-rose-50/50 dark:bg-rose-950/35 border-rose-200 dark:border-rose-800/70'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    {fullyCorrect ? (
                      <CheckCircle2
                        className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="w-5 h-5 text-rose-700 dark:text-rose-400 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <p
                        className={`text-sm font-semibold ${
                          fullyCorrect
                            ? 'text-emerald-950 dark:text-emerald-200'
                            : 'text-rose-950 dark:text-rose-200'
                        }`}
                      >
                        {fullyCorrect
                          ? t.verdictExact
                          : ruleIsCorrect || ghunnaIsCorrect
                          ? t.verdictPartial
                          : t.verdictWrong}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                        {t.feedbackRulePrefix}{' '}
                        <strong
                          className={`font-semibold ${correctTheme.textStrong}`}
                        >
                          {correctOption?.label[lang]}
                        </strong>{' '}
                        · {t.feedbackGhunnaPrefix}{' '}
                        <strong className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                          {currentQuestion.hasGhunna ? t.yes : t.no}
                        </strong>{' '}
                        · {t.feedbackLetterPrefix}{' '}
                        <strong className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                          {currentQuestion.targetLetter} (
                          {currentQuestion.targetLetterName[lang]})
                        </strong>
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  {currentQuestion.explanation[lang]}
                </p>

                {currentQuestion.specialNote && (
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-300 pt-2 border-t border-slate-200/80 dark:border-slate-700/70">
                    {t.notePrefix} {currentQuestion.specialNote[lang]}
                  </p>
                )}

                <div className="pt-1 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white dark:text-slate-950 bg-slate-900 dark:bg-emerald-400 rounded-lg hover:bg-slate-800 dark:hover:bg-emerald-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-emerald-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1E293B]"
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
          </section>
        </div>
      )}
    </div>
  );
}
