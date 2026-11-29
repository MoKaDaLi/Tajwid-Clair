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
import { QUIZ_RULE_OPTIONS, RULE_THEMES } from '../data/tajwidModules';
import { ContextType, QuizQuestion, QuizRuleId } from '../types/tajwid';
import {
  loadActiveQuizSession,
  saveActiveQuizSession,
  StoredProgress,
} from '../utils/offlineStorage';

export type QuizMode = 'all' | 'noon' | 'meem' | 'errors';

interface QuizTrainerProps {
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
    if (saved && saved.deckIds.length > 0 && saved.currentIndex < saved.deckIds.length) {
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

  const initialState = useMemo(
    () =>
      computeInitialQuizState(
        questionBank,
        missedIds,
        initialMode,
        forceFreshMode
      ),
    // Run once per mount (component remounts when nonce increments)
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

  // Persist active session progress locally for seamless offline resume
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

  return (
    <div className="space-y-8">
      {/* Header & Quiz Mode Bar */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
        <div className="max-w-2xl space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span>Module 01</span>
            <span aria-hidden="true">·</span>
            <span>Banque locale de {questionBank.length} extraits coraniques</span>
            <span aria-hidden="true">·</span>
            <span>Progression sauvegardée hors ligne</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950 text-balance">
            Entraînement &amp; Quiz
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Pour chaque extrait coranique, identifiez le nom exact de la règle applicable puis indiquez s’il faut prononcer une ghunna de 2 temps.
          </p>
        </div>

        {/* Mode Segmented Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Choisir la série de quiz"
            className="inline-flex flex-wrap items-center p-1 bg-slate-100 rounded-lg border border-slate-200"
          >
            {(
              [
                { id: 'all', label: `Toutes (${questionBank.length})` },
                { id: 'noon', label: `Noon & Tanween (${noonCount})` },
                { id: 'meem', label: `Meem Sakinah (${meemCount})` },
                { id: 'errors', label: `Erreurs (${missedIds.length})` },
              ] as const
            ).map((item) => {
              const active = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => startSession(item.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                    active
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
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
      <div className="flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-slate-600">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 tabular-nums">
          <span>
            Question{' '}
            <strong className="font-semibold text-slate-950">
              {deck.length > 0
                ? `${Math.min(currentIndex + 1, deck.length)} / ${deck.length}`
                : '0 / 0'}
            </strong>
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span>
            Session{' '}
            <strong className="font-semibold text-slate-950">
              {sessionScore} / {sessionAnswered}
            </strong>
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span>
            Total sauvegardé{' '}
            <strong className="font-semibold text-slate-950">
              {progress.totalCorrect} / {progress.totalAnswered}
            </strong>
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span>
            Série{' '}
            <strong className="font-semibold text-slate-950">
              {progress.currentStreak}
            </strong>
            {progress.bestStreak > 0 && (
              <span className="text-slate-400">
                {' '}
                (record {progress.bestStreak})
              </span>
            )}
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span>
            À retravailler{' '}
            <strong className="font-semibold text-slate-950">
              {missedIds.length}
            </strong>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowHelperText((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-950 transition-colors whitespace-nowrap shrink-0"
          >
            {showHelperText ? (
              <>
                <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Masquer translittération</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Afficher translittération</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => startSession(mode)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-950 transition-colors whitespace-nowrap shrink-0"
          >
            <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Mélanger</span>
          </button>

          {progress.totalAnswered > 0 && (
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                startSession('all');
              }}
              className="text-xs font-medium text-slate-500 hover:text-slate-950 underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Réinitialiser
            </button>
          )}
        </div>
      </div>

      {/* Thin Progress Line */}
      {deck.length > 0 && (
        <div
          aria-hidden="true"
          className="h-1 w-full bg-slate-200 rounded-full overflow-hidden"
        >
          <div
            className="h-full bg-slate-900 transition-transform duration-300 origin-left"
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
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-4">
          <CheckCircle2
            className="w-9 h-9 text-emerald-700 mx-auto"
            aria-hidden="true"
          />
          <div className="space-y-1 max-w-md mx-auto">
            <h2 className="font-display text-xl font-semibold text-slate-950">
              Aucune erreur à retravailler
            </h2>
            <p className="text-sm text-slate-600">
              Votre liste d’erreurs est vide. Lancez une série complète pour continuer à vous entraîner sur les 25 exemples coraniques.
            </p>
          </div>
          <button
            type="button"
            onClick={() => startSession('all')}
            className="px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors"
          >
            Démarrer la série complète
          </button>
        </div>
      ) : sessionComplete ? (
        /* Session Completion Summary */
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div className="space-y-1">
              <p className="text-xs font-medium text-slate-500">
                Session terminée
              </p>
              <h2 className="font-display text-2xl font-semibold text-slate-950">
                Résultat : {sessionScore} / {deck.length} réponses exactes (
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
                  className="px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                >
                  Retravailler mes erreurs ({missedIds.length})
                </button>
              )}
              <button
                type="button"
                onClick={() => startSession('all')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Nouvelle série</span>
              </button>
            </div>
          </div>

          {sessionMissed.length > 0 ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900">
                  Points à revoir de cette session ({sessionMissed.length})
                </h3>
                <button
                  type="button"
                  onClick={onClearMissed}
                  className="text-xs font-medium text-slate-500 hover:text-slate-900 underline underline-offset-4"
                >
                  Réinitialiser le suivi des erreurs
                </button>
              </div>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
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
                          <span className="font-arabic text-2xl text-slate-950">
                            {item.arabic}
                          </span>
                          <span className="text-xs text-slate-500">
                            {item.surahRef}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600">
                          <strong className={`font-semibold ${th.textStrong}`}>
                            {opt?.label}
                          </strong>{' '}
                          ·{' '}
                          {item.hasGhunna
                            ? 'Ghunna de 2 temps'
                            : 'Sans ghunna prolongée'}{' '}
                          · Lettre déclencheuse : {item.targetLetter} (
                          {item.targetLetterName})
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onInspectLetter(item.context, item.targetLetter)
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-950 whitespace-nowrap shrink-0"
                      >
                        <span>Voir dans l’Explorateur</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <p className="text-sm text-emerald-800 font-medium">
              Parfait ! Vous n’avez commis aucune erreur durant cette session.
            </p>
          )}
        </section>
      ) : (
        /* Active Question Workspace */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (5 cols): Quranic Verse Prompt */}
          <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
              <span>{currentQuestion.surahRef}</span>
              {submitted && (
                <span className="font-medium text-slate-700">
                  {currentQuestion.sourceForm}
                </span>
              )}
            </div>

            <div className="py-6 text-center space-y-4">
              <p className="font-arabic text-4xl sm:text-5xl text-slate-950">
                {currentQuestion.arabic}
              </p>

              {(showHelperText || submitted) && (
                <div className="space-y-1 pt-2">
                  <p className="text-sm font-medium text-slate-800">
                    {currentQuestion.transliteration}
                  </p>
                  <p className="text-xs text-slate-500">
                    « {currentQuestion.translation} »
                  </p>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
              <span>Observez la rencontre vocalisée ci-dessus.</span>
              {submitted && (
                <button
                  type="button"
                  onClick={() =>
                    onInspectLetter(
                      currentQuestion.context,
                      currentQuestion.targetLetter
                    )
                  }
                  className="inline-flex items-center gap-1 font-semibold text-slate-800 hover:text-slate-950 underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  <span>Explorer {currentQuestion.targetLetter}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </section>

          {/* Right Column (7 cols): Dual-Step Answer Controls + Pedagogical Correction */}
          <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
            {/* Step A: Rule Name */}
            <fieldset disabled={submitted} className="space-y-4">
              <legend className="text-sm font-semibold text-slate-950">
                A. Quelle est la règle de Tajwid appliquée ?
              </legend>

              <div className="space-y-4">
                {/* Group 1: Noon Sakinah & Tanween */}
                <div className="space-y-2">
                  <p className="text-xs font-medium text-slate-500">
                    Noon Sakinah (نْ) &amp; Tanween (ــًـٍـٌ)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {noonOptions.map((option) => {
                      const isSelected = selectedRule === option.id;
                      const isCorrectOpt =
                        submitted && currentQuestion.correctRuleId === option.id;
                      const isWrongChoice =
                        submitted && isSelected && !isCorrectOpt;

                      let btnStyle =
                        'bg-white border-slate-200 text-slate-800 hover:border-slate-400';
                      if (isCorrectOpt) {
                        btnStyle =
                          'bg-emerald-50 border-emerald-600 text-emerald-950 ring-1 ring-emerald-600';
                      } else if (isWrongChoice) {
                        btnStyle =
                          'bg-rose-50 border-rose-500 text-rose-950 ring-1 ring-rose-500';
                      } else if (isSelected) {
                        btnStyle =
                          'bg-slate-900 border-slate-900 text-white';
                      }

                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setSelectedRule(option.id)}
                          className={`min-h-[44px] px-3.5 py-2.5 rounded-lg border text-left transition-colors duration-150 flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${btnStyle}`}
                        >
                          <span className="text-sm font-medium whitespace-nowrap truncate">
                            {option.label}
                          </span>
                          <span
                            className={`font-arabic text-base leading-none shrink-0 ${
                              isSelected && !submitted
                                ? 'text-slate-300'
                                : 'text-slate-500'
                            }`}
                          >
                            {option.arabicLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Group 2: Meem Sakinah */}
                <div className="space-y-2 pt-1">
                  <p className="text-xs font-medium text-slate-500">
                    Meem Sakinah (مْ)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {meemOptions.map((option) => {
                      const isSelected = selectedRule === option.id;
                      const isCorrectOpt =
                        submitted && currentQuestion.correctRuleId === option.id;
                      const isWrongChoice =
                        submitted && isSelected && !isCorrectOpt;

                      let btnStyle =
                        'bg-white border-slate-200 text-slate-800 hover:border-slate-400';
                      if (isCorrectOpt) {
                        btnStyle =
                          'bg-emerald-50 border-emerald-600 text-emerald-950 ring-1 ring-emerald-600';
                      } else if (isWrongChoice) {
                        btnStyle =
                          'bg-rose-50 border-rose-500 text-rose-950 ring-1 ring-rose-500';
                      } else if (isSelected) {
                        btnStyle =
                          'bg-slate-900 border-slate-900 text-white';
                      }

                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setSelectedRule(option.id)}
                          className={`min-h-[44px] px-3.5 py-2.5 rounded-lg border text-left transition-colors duration-150 flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${btnStyle}`}
                        >
                          <span className="text-sm font-medium whitespace-nowrap truncate">
                            {option.label}
                          </span>
                          <span
                            className={`font-arabic text-base leading-none shrink-0 ${
                              isSelected && !submitted
                                ? 'text-slate-300'
                                : 'text-slate-500'
                            }`}
                          >
                            {option.arabicLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </fieldset>

            {/* Step B: Ghunna (2 temps) */}
            <fieldset
              disabled={submitted}
              className="pt-5 border-t border-slate-200 space-y-3"
            >
              <legend className="text-sm font-semibold text-slate-950">
                B. Y a-t-il une ghunna de 2 temps ?
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    value: true,
                    label: 'Oui — Ghunna (2 temps)',
                  },
                  {
                    value: false,
                    label: 'Non — Sans ghunna prolongée',
                  },
                ].map((choice) => {
                  const isSelected = selectedGhunna === choice.value;
                  const isCorrectChoice =
                    submitted && currentQuestion.hasGhunna === choice.value;
                  const isWrongChoice =
                    submitted && isSelected && !isCorrectChoice;

                  let btnStyle =
                    'bg-white border-slate-200 text-slate-800 hover:border-slate-400';
                  if (isCorrectChoice) {
                    btnStyle =
                      'bg-emerald-50 border-emerald-600 text-emerald-950 ring-1 ring-emerald-600';
                  } else if (isWrongChoice) {
                    btnStyle =
                      'bg-rose-50 border-rose-500 text-rose-950 ring-1 ring-rose-500';
                  } else if (isSelected) {
                    btnStyle = 'bg-slate-900 border-slate-900 text-white';
                  }

                  return (
                    <button
                      key={String(choice.value)}
                      type="button"
                      onClick={() => setSelectedGhunna(choice.value)}
                      className={`min-h-[44px] px-4 py-2.5 rounded-lg border text-sm font-medium text-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${btnStyle}`}
                    >
                      {choice.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Validate Button OR Pedagogical Feedback */}
            {!submitted ? (
              <div className="pt-2 flex items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  {selectedRule === null || selectedGhunna === null
                    ? 'Sélectionnez une règle (A) et la ghunna (B) pour valider.'
                    : 'Prêt à vérifier votre réponse.'}
                </p>
                <button
                  type="button"
                  disabled={selectedRule === null || selectedGhunna === null}
                  onClick={handleValidate}
                  className="px-5 py-2.5 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
                >
                  Valider ma réponse
                </button>
              </div>
            ) : (
              <div
                aria-live="polite"
                className={`p-5 rounded-lg border space-y-4 ${
                  fullyCorrect
                    ? 'bg-emerald-50/60 border-emerald-200'
                    : 'bg-rose-50/50 border-rose-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    {fullyCorrect ? (
                      <CheckCircle2
                        className="w-5 h-5 text-emerald-700 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="w-5 h-5 text-rose-700 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <p
                        className={`text-sm font-semibold ${
                          fullyCorrect ? 'text-emerald-950' : 'text-rose-950'
                        }`}
                      >
                        {fullyCorrect
                          ? 'Réponse exacte'
                          : ruleIsCorrect || ghunnaIsCorrect
                          ? 'Réponse partielle — ajoutée aux erreurs à retravailler'
                          : 'À retravailler — ajoutée à votre liste de révision'}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Règle :{' '}
                        <strong className={`font-semibold ${correctTheme.textStrong}`}>
                          {correctOption?.label}
                        </strong>{' '}
                        · Ghunna 2 temps :{' '}
                        <strong className="font-semibold text-slate-900">
                          {currentQuestion.hasGhunna ? 'Oui' : 'Non'}
                        </strong>{' '}
                        · Lettre :{' '}
                        <strong className="font-semibold text-slate-900">
                          {currentQuestion.targetLetter} ({currentQuestion.targetLetterName})
                        </strong>
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-800 leading-relaxed">
                  {currentQuestion.explanation}
                </p>

                {currentQuestion.specialNote && (
                  <p className="text-xs font-medium text-slate-700 pt-2 border-t border-slate-200/80">
                    Note : {currentQuestion.specialNote}
                  </p>
                )}

                <div className="pt-1 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
                  >
                    <span>
                      {currentIndex + 1 >= deck.length
                        ? 'Voir le bilan'
                        : 'Question suivante'}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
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
