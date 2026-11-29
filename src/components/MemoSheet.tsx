import { useState } from 'react';
import { AlertTriangle, ArrowRight, ArrowUpRight, Award, Info } from 'lucide-react';
import { UI_STRINGS } from '../data/i18n';
import { COMPARATIVE_ROWS } from '../data/noonMeemData';
import {
  EXTRA_MODULES_MEMO,
  GHUNNA_RANKS,
  RULE_THEMES,
  TAJWID_MODULES,
} from '../data/tajwidModules';
import {
  ComparativeColumnEntry,
  ContextType,
  Language,
  ModuleId,
  RuleFamily,
} from '../types/tajwid';

interface MemoSheetProps {
  lang: Language;
  activeModule: ModuleId;
  onSelectModule: (moduleId: ModuleId) => void;
  onInspectLetter: (context: ContextType, letterChar: string) => void;
  onStartModuleQuiz: (moduleId: ModuleId) => void;
  onStartMockExam: () => void;
}

type GhunnaFilter = 'all' | 'with_ghunna' | 'without_ghunna';

export function MemoSheet({
  lang,
  activeModule,
  onSelectModule,
  onInspectLetter,
  onStartModuleQuiz,
  onStartMockExam,
}: MemoSheetProps) {
  const [ghunnaFilter, setGhunnaFilter] = useState<GhunnaFilter>('all');
  const t = UI_STRINGS[lang].memo;
  const activeModMeta =
    TAJWID_MODULES.find((m) => m.id === activeModule) ?? TAJWID_MODULES[0];

  const isCellDimmed = (entry: ComparativeColumnEntry): boolean => {
    if (!entry.available) return false;
    if (ghunnaFilter === 'all') return false;
    if (ghunnaFilter === 'with_ghunna') return entry.hasGhunna === 'no';
    if (ghunnaFilter === 'without_ghunna') return entry.hasGhunna === 'yes';
    return false;
  };

  const renderLetterButtons = (
    letters: string[],
    context: ContextType,
    family: RuleFamily
  ) => {
    const theme = RULE_THEMES[family];
    return (
      <div
        dir="rtl"
        className="flex flex-wrap gap-1.5 mt-3"
        aria-label={t.lettersLabel}
      >
        {letters.map((char) => (
          <button
            key={`${context}-${char}`}
            type="button"
            onClick={() => onInspectLetter(context, char)}
            title={t.exploreLetterTitle(char)}
            className={`min-w-[40px] h-10 px-2.5 rounded-md border text-xl font-arabic leading-none flex items-center justify-center transition-colors duration-150 ${theme.bgSubtle} ${theme.border} ${theme.textStrong} hover:bg-white dark:hover:bg-[#0F172A] hover:border-slate-400 dark:hover:border-slate-500 focus-visible:outline-none focus-visible:ring-2 ${theme.activeRing}`}
          >
            {char}
          </button>
        ))}
      </div>
    );
  };

  const extraMemo =
    activeModule !== 'noon-meem-sakinah'
      ? EXTRA_MODULES_MEMO[activeModule]
      : null;

  return (
    <div className="space-y-8">
      {/* 4-Module Switcher Bar */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
          {t.moduleSelectorLabel}
        </p>
        <div
          role="tablist"
          aria-label={t.moduleSelectorLabel}
          className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-[#1E293B] rounded-lg border border-slate-200 dark:border-slate-700/80"
        >
          {TAJWID_MODULES.map((mod) => {
            const isSelected = mod.id === activeModule;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectModule(mod.id)}
                className={`px-3 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-slate-200 ${
                  isSelected
                    ? 'bg-white dark:bg-[#0F172A] text-slate-950 dark:text-[#F8FAFC] shadow-xs font-semibold'
                    : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-[#F8FAFC]'
                }`}
              >
                <span className="tabular-nums opacity-65 me-1.5">
                  {mod.number}.
                </span>
                <span>{mod.title[lang]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* General Mock Exam Banner (Home Entry Point) */}
      <section className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/80 border-t-2 border-t-emerald-700 dark:border-t-emerald-400 rounded-xl px-5 py-4 sm:px-6 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-emerald-800 dark:text-emerald-300">
            {t.mockExamKicker}
          </p>
          <h2 className="font-display text-lg font-semibold text-slate-950 dark:text-[#F8FAFC]">
            {t.mockExamTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8] max-w-2xl leading-relaxed">
            {t.mockExamSub}
          </p>
        </div>
        <button
          type="button"
          onClick={onStartMockExam}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white dark:text-slate-950 bg-slate-900 dark:bg-emerald-400 rounded-lg hover:bg-slate-800 dark:hover:bg-emerald-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-emerald-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0F172A]"
        >
          <Award className="w-4 h-4" aria-hidden="true" />
          <span>{t.mockExamBtn}</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
        </button>
      </section>

      {/* MODULE 01: NOON SAKINAH, TANWEEN & MEEM SAKINAH + 4 GHUNNA RANKS */}
      {activeModule === 'noon-meem-sakinah' ? (
        <>
          {/* Editorial Intro & Interactive Filter Bar */}
          <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-700/80">
            <div className="max-w-2xl space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
                <span>
                  {UI_STRINGS[lang].chapters.modulePrefix} {activeModMeta.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{t.kickerSheet}</span>
                <span aria-hidden="true">·</span>
                <span>{t.kickerClickLetter}</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950 dark:text-[#F8FAFC] text-balance">
                {lang === 'fr' ? (
                  <>
                    Noon Sakinah (
                    <span className="font-arabic text-3xl sm:text-4xl font-normal">
                      نْ
                    </span>
                    ), Tanween (
                    <span className="font-arabic text-3xl sm:text-4xl font-normal">
                      ــًـٍـٌ
                    </span>
                    ) &amp; Meem Sakinah (
                    <span className="font-arabic text-3xl sm:text-4xl font-normal">
                      مْ
                    </span>
                    )
                  </>
                ) : (
                  activeModMeta.title.ar
                )}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                {activeModMeta.summary[lang]}
              </p>
            </div>

            {/* Interactive Ghunna Highlight Filter */}
            <div className="flex flex-col sm:items-end gap-2 shrink-0">
              <span className="text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
                {t.filterGhunnaLabel}
              </span>
              <div
                role="group"
                aria-label={t.filterGhunnaLabel}
                className="inline-flex items-center p-1 bg-slate-100 dark:bg-[#1E293B] rounded-lg border border-slate-200/80 dark:border-slate-700"
              >
                {(
                  [
                    { id: 'all', label: t.filterAll },
                    { id: 'with_ghunna', label: t.filterWithGhunna },
                    { id: 'without_ghunna', label: t.filterWithoutGhunna },
                  ] as const
                ).map((option) => {
                  const active = ghunnaFilter === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setGhunnaFilter(option.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-slate-200 ${
                        active
                          ? 'bg-white dark:bg-[#0F172A] text-slate-950 dark:text-[#F8FAFC] shadow-xs'
                          : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-[#F8FAFC]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Coherent Color Legend */}
          <div
            aria-label={t.colorLegendLabel}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-[#94A3B8]"
          >
            <span className="font-semibold text-slate-800 dark:text-[#F8FAFC]">
              {t.colorLegendLabel}
            </span>
            {(['izhar', 'idgham', 'ikhfa', 'iqlab'] as RuleFamily[]).map(
              (family) => {
                const theme = RULE_THEMES[family];
                return (
                  <div key={family} className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`w-2.5 h-2.5 rounded-xs ${theme.swatch}`}
                    />
                    <span className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      {theme.label[lang]}
                    </span>
                    {lang === 'fr' && (
                      <>
                        <span
                          aria-hidden="true"
                          className="text-slate-300 dark:text-slate-600"
                        >
                          /
                        </span>
                        <span className="font-arabic text-base leading-none text-slate-700 dark:text-slate-300">
                          {theme.labelAr}
                        </span>
                      </>
                    )}
                  </div>
                );
              }
            )}
          </div>

          {/* Aligned 4-Row Comparative Table */}
          <section className="space-y-6">
            {/* Desktop Column Headers */}
            <div className="hidden lg:grid lg:grid-cols-2 gap-6 px-1">
              <div className="flex items-baseline justify-between pb-3 border-b-2 border-slate-900 dark:border-slate-300">
                <div>
                  <h2 className="font-display text-lg font-semibold text-slate-950 dark:text-[#F8FAFC]">
                    {t.noonColumnTitle}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-[#94A3B8] mt-0.5">
                    {t.noonColumnSub}
                  </p>
                </div>
                <span className="font-arabic text-3xl text-slate-800 dark:text-slate-200 leading-none">
                  نْ · ــًـٍـٌ
                </span>
              </div>

              <div className="flex items-baseline justify-between pb-3 border-b-2 border-slate-900 dark:border-slate-300">
                <div>
                  <h2 className="font-display text-lg font-semibold text-slate-950 dark:text-[#F8FAFC]">
                    {t.meemColumnTitle}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-[#94A3B8] mt-0.5">
                    {t.meemColumnSub}
                  </p>
                </div>
                <span className="font-arabic text-3xl text-slate-800 dark:text-slate-200 leading-none">
                  مْ
                </span>
              </div>
            </div>

            {/* 4 Aligned Rows */}
            <div className="space-y-8">
              {COMPARATIVE_ROWS.map((row) => {
                const theme = RULE_THEMES[row.family];
                const noonDimmed = isCellDimmed(row.noon);
                const meemDimmed = isCellDimmed(row.meem);

                return (
                  <article
                    key={row.family}
                    className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/80 rounded-xl overflow-hidden transition-colors"
                  >
                    {/* Row Family Banner */}
                    <div
                      className={`px-5 sm:px-6 py-3.5 border-t-2 border-b border-slate-200 dark:border-slate-700/80 flex items-center justify-between gap-4 ${theme.borderTop} ${theme.bgSubtle}`}
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="text-xs font-semibold tabular-nums text-slate-500 dark:text-[#94A3B8]">
                          {row.index}.
                        </span>
                        <h3
                          className={`font-display text-lg font-semibold ${theme.textStrong}`}
                        >
                          {row.title[lang]}
                        </h3>
                      </div>
                      <span
                        className={`font-arabic text-2xl font-bold leading-none ${theme.text}`}
                      >
                        {row.titleAr}
                      </span>
                    </div>

                    {/* Aligned 2-Column Comparison Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x rtl:lg:divide-x-reverse divide-slate-200 dark:divide-slate-700/80">
                      {/* Column 1: Noon Sakinah & Tanween */}
                      <div
                        className={`p-5 sm:p-6 flex flex-col justify-between transition-opacity duration-200 ${
                          noonDimmed ? 'opacity-35' : 'opacity-100'
                        }`}
                      >
                        <div className="space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-[#94A3B8]">
                            <span className="font-semibold text-slate-700 dark:text-slate-200">
                              {t.noonShortContext}
                            </span>
                            <span>{row.noon.lettersCountLabel[lang]}</span>
                          </div>

                          <div>
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h4
                                className={`text-base font-semibold ${theme.textStrong}`}
                              >
                                {row.noon.ruleName[lang]}
                              </h4>
                              {lang === 'fr' && (
                                <span className="font-arabic text-xl text-slate-600 dark:text-slate-300 leading-none">
                                  {row.noon.arabicName}
                                </span>
                              )}
                            </div>
                            <p className="text-xs font-medium text-slate-600 dark:text-[#94A3B8] mt-1">
                              {t.ghunnaPrefix}{' '}
                              <span className="text-slate-900 dark:text-[#F8FAFC] font-semibold">
                                {row.noon.ghunnaSummary[lang]}
                              </span>
                            </p>
                          </div>

                          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                            {row.noon.description[lang]}
                          </p>

                          {row.noon.letters &&
                            renderLetterButtons(
                              row.noon.letters,
                              'noon',
                              row.family
                            )}

                          {row.noon.subGroups && (
                            <div className="space-y-4 pt-1">
                              {row.noon.subGroups.map((group) => {
                                const groupDimmed =
                                  (ghunnaFilter === 'with_ghunna' &&
                                    !group.ghunna) ||
                                  (ghunnaFilter === 'without_ghunna' &&
                                    group.ghunna);
                                return (
                                  <div
                                    key={group.title.fr}
                                    className={`pt-3 border-t border-slate-100 dark:border-slate-700/70 transition-opacity duration-200 ${
                                      groupDimmed ? 'opacity-35' : 'opacity-100'
                                    }`}
                                  >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                      <p className="text-xs font-semibold text-slate-900 dark:text-[#F8FAFC]">
                                        {group.title[lang]}
                                      </p>
                                      {group.mnemonic && (
                                        <span className="text-xs text-slate-500 dark:text-[#94A3B8]">
                                          {t.mnemonicPrefix}{' '}
                                          <span className="font-arabic text-lg text-slate-900 dark:text-[#F8FAFC]">
                                            {group.mnemonic}
                                          </span>
                                        </span>
                                      )}
                                    </div>
                                    {renderLetterButtons(
                                      group.letters,
                                      'noon',
                                      row.family
                                    )}
                                    <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-xs text-slate-600 dark:text-[#94A3B8]">
                                      <span className="font-arabic text-2xl text-slate-950 dark:text-[#F8FAFC]">
                                        {group.example.arabic}
                                      </span>
                                      <span>
                                        {lang === 'fr' && (
                                          <>
                                            <em className="not-italic font-medium text-slate-800 dark:text-slate-200">
                                              {group.example.transliteration}
                                            </em>{' '}
                                            · « {group.example.translation.fr} »
                                            ·{' '}
                                          </>
                                        )}
                                        {lang === 'ar' && (
                                          <>
                                            {group.example.translation.ar} ·{' '}
                                          </>
                                        )}
                                        {group.example.surahRef[lang]}
                                      </span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          {row.noon.examples && (
                            <div className="pt-3 border-t border-slate-100 dark:border-slate-700/70 grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {row.noon.examples.map((ex) => (
                                <div key={ex.arabic} className="space-y-0.5">
                                  <p className="font-arabic text-2xl text-slate-950 dark:text-[#F8FAFC]">
                                    {ex.arabic}
                                  </p>
                                  {lang === 'fr' ? (
                                    <>
                                      <p className="text-xs text-slate-700 dark:text-slate-200 font-medium">
                                        {ex.transliteration}
                                      </p>
                                      <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
                                        « {ex.translation.fr} » ·{' '}
                                        {ex.surahRef.fr}
                                      </p>
                                    </>
                                  ) : (
                                    <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                                      {ex.translation.ar} · {ex.surahRef.ar}
                                    </p>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}

                          {row.noon.callout && (
                            <div className="mt-4 p-4 rounded-lg border border-blue-200 dark:border-blue-800/70 bg-blue-50/50 dark:bg-blue-950/35 space-y-2.5">
                              <div className="flex items-start gap-2.5">
                                <Info
                                  className="w-4 h-4 text-blue-800 dark:text-blue-300 shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <div className="space-y-1">
                                  <p className="text-xs font-semibold text-blue-950 dark:text-blue-200">
                                    {row.noon.callout.title[lang]}
                                  </p>
                                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                                    {row.noon.callout.body[lang]}
                                  </p>
                                </div>
                              </div>
                              {row.noon.callout.examplesArabic && (
                                <div
                                  dir="rtl"
                                  className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1"
                                >
                                  {row.noon.callout.examplesArabic.map(
                                    (word) => (
                                      <div
                                        key={word.arabic}
                                        className="text-center py-1.5 px-2 bg-white dark:bg-[#0F172A] rounded border border-blue-100 dark:border-blue-900/70"
                                      >
                                        <p className="font-arabic text-xl text-slate-950 dark:text-[#F8FAFC] leading-snug">
                                          {word.arabic}
                                        </p>
                                        {lang === 'fr' && (
                                          <p
                                            dir="ltr"
                                            className="text-[11px] text-slate-500 dark:text-[#94A3B8] mt-0.5"
                                          >
                                            {word.transliteration}
                                          </p>
                                        )}
                                      </div>
                                    )
                                  )}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Column 2: Meem Sakinah */}
                      {row.meem.available ? (
                        <div
                          className={`p-5 sm:p-6 flex flex-col justify-between transition-opacity duration-200 ${
                            meemDimmed ? 'opacity-35' : 'opacity-100'
                          }`}
                        >
                          <div className="space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-[#94A3B8]">
                              <span className="font-semibold text-slate-700 dark:text-slate-200">
                                {t.meemShortContext}
                              </span>
                              <span>{row.meem.lettersCountLabel[lang]}</span>
                            </div>

                            <div>
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h4
                                  className={`text-base font-semibold ${theme.textStrong}`}
                                >
                                  {row.meem.ruleName[lang]}
                                </h4>
                                {lang === 'fr' && (
                                  <span className="font-arabic text-xl text-slate-600 dark:text-slate-300 leading-none">
                                    {row.meem.arabicName}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs font-medium text-slate-600 dark:text-[#94A3B8] mt-1">
                                {t.ghunnaPrefix}{' '}
                                <span className="text-slate-900 dark:text-[#F8FAFC] font-semibold">
                                  {row.meem.ghunnaSummary[lang]}
                                </span>
                              </p>
                            </div>

                            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                              {row.meem.description[lang]}
                            </p>

                            {row.meem.letters ? (
                              renderLetterButtons(
                                row.meem.letters,
                                'meem',
                                row.family
                              )
                            ) : (
                              <div className="pt-1">
                                <button
                                  type="button"
                                  onClick={() => onInspectLetter('meem', 'و')}
                                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300 hover:text-emerald-950 dark:hover:text-emerald-200 underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded"
                                >
                                  <span>{t.explore26Letters}</span>
                                  <ArrowUpRight
                                    className="w-3.5 h-3.5 rtl:-scale-x-100"
                                    aria-hidden="true"
                                  />
                                </button>
                              </div>
                            )}

                            {row.meem.examples && (
                              <div className="pt-3 border-t border-slate-100 dark:border-slate-700/70 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {row.meem.examples.map((ex) => (
                                  <div key={ex.arabic} className="space-y-0.5">
                                    <p className="font-arabic text-2xl text-slate-950 dark:text-[#F8FAFC]">
                                      {ex.arabic}
                                    </p>
                                    {lang === 'fr' ? (
                                      <>
                                        <p className="text-xs text-slate-700 dark:text-slate-200 font-medium">
                                          {ex.transliteration}
                                        </p>
                                        <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
                                          « {ex.translation.fr} » ·{' '}
                                          {ex.surahRef.fr}
                                        </p>
                                      </>
                                    ) : (
                                      <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                                        {ex.translation.ar} · {ex.surahRef.ar}
                                      </p>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}

                            {row.meem.callout && (
                              <div className="mt-4 p-4 rounded-lg border border-amber-300 dark:border-amber-700/70 bg-amber-50/70 dark:bg-amber-950/35 space-y-2.5">
                                <div className="flex items-start gap-2.5">
                                  <AlertTriangle
                                    className="w-4 h-4 text-amber-800 dark:text-amber-300 shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <div className="space-y-1">
                                    <p className="text-xs font-semibold text-amber-950 dark:text-amber-200">
                                      {row.meem.callout.title[lang]}
                                    </p>
                                    <p className="text-xs text-slate-800 dark:text-slate-300 leading-relaxed">
                                      {row.meem.callout.body[lang]}
                                    </p>
                                  </div>
                                </div>
                                {row.meem.callout.examplesArabic && (
                                  <div className="flex flex-wrap items-center gap-3 pt-1">
                                    {row.meem.callout.examplesArabic.map(
                                      (item, idx) => (
                                        <button
                                          key={item.arabic}
                                          type="button"
                                          onClick={() =>
                                            onInspectLetter(
                                              'meem',
                                              idx === 0 ? 'و' : 'ف'
                                            )
                                          }
                                          className="flex items-center gap-2.5 px-3 py-1.5 bg-white dark:bg-[#0F172A] rounded border border-amber-200 dark:border-amber-800/70 hover:border-amber-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                                        >
                                          <span className="font-arabic text-xl text-slate-950 dark:text-[#F8FAFC] leading-none">
                                            {item.arabic}
                                          </span>
                                          {lang === 'fr' && (
                                            <span className="text-xs text-slate-600 dark:text-[#94A3B8]">
                                              {item.transliteration}
                                            </span>
                                          )}
                                        </button>
                                      )
                                    )}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="p-5 sm:p-6 bg-slate-100/80 dark:bg-[#0F172A]/70 flex flex-col items-center justify-center text-center min-h-[200px]">
                          <div className="max-w-sm space-y-2">
                            <p className="text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
                              {t.meemShortContext}
                            </p>
                            <p className="font-display text-lg font-semibold text-slate-600 dark:text-slate-300">
                              {row.meem.ruleName[lang]}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-[#94A3B8] leading-relaxed">
                              {row.meem.unavailableText?.[lang]}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Dedicated Section: The 4 Degrees of Ghunna (مراتب الغنّة الأربعة) */}
          <section
            aria-labelledby="ghunna-ranks-heading"
            className="pt-8 border-t border-slate-200 dark:border-slate-700/80 space-y-5"
          >
            <div className="max-w-3xl space-y-1.5">
              <p className="text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
                {t.ghunnaRanksKicker}
              </p>
              <h2
                id="ghunna-ranks-heading"
                className="font-display text-xl sm:text-2xl font-semibold text-slate-950 dark:text-[#F8FAFC]"
              >
                {t.ghunnaRanksTitle}
              </h2>
              <p className="text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                {t.ghunnaRanksIntro}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {GHUNNA_RANKS.map((item) => {
                const theme = RULE_THEMES[item.color];
                return (
                  <article
                    key={item.rank}
                    className={`bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/80 border-t-2 ${theme.borderTop} rounded-xl p-5 space-y-3`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="space-y-0.5">
                        <p className="text-xs font-medium text-slate-500 dark:text-[#94A3B8] tabular-nums">
                          {item.durationLabel[lang]}
                        </p>
                        <h3
                          className={`font-display text-lg font-semibold ${theme.textStrong}`}
                        >
                          {lang === 'fr'
                            ? item.titleFr
                            : `${item.rank}. ${item.arabicTitle}`}
                        </h3>
                      </div>
                      {lang === 'fr' && (
                        <span
                          className={`font-arabic text-2xl font-bold leading-none shrink-0 ${theme.text}`}
                        >
                          {item.arabicTitle}
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-relaxed">
                      {item.condition[lang]}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                      {item.details[lang]}
                    </p>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-700/70 space-y-2">
                      {item.examples.map((ex) => (
                        <div
                          key={ex.arabic}
                          className="flex flex-wrap items-baseline justify-between gap-2 text-xs"
                        >
                          <span className="font-arabic text-2xl text-slate-950 dark:text-[#F8FAFC]">
                            {ex.arabic}
                          </span>
                          <span className="text-slate-500 dark:text-[#94A3B8]">
                            {lang === 'fr' ? (
                              <>
                                <em className="not-italic font-medium text-slate-700 dark:text-slate-300">
                                  {ex.transliteration}
                                </em>{' '}
                                · {ex.note.fr}
                              </>
                            ) : (
                              ex.note.ar
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </>
      ) : (
        /* MODULES 02, 03, 04: COMPLETE BILINGUAL FICHES MÉMO */
        extraMemo && (
          <div className="space-y-8">
            <section className="max-w-3xl space-y-2 pb-6 border-b border-slate-200 dark:border-slate-700/80">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
                <span>
                  {UI_STRINGS[lang].chapters.modulePrefix} {activeModMeta.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{t.kickerSheet}</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950 dark:text-[#F8FAFC] text-balance">
                {extraMemo.heading[lang]}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                {extraMemo.intro[lang]}
              </p>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {extraMemo.sections.map((sec) => {
                const theme = RULE_THEMES[sec.color];
                return (
                  <article
                    key={sec.id}
                    className={`bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/80 border-t-2 ${theme.borderTop} rounded-xl p-6 flex flex-col justify-between gap-5`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-baseline justify-between gap-3">
                        <div className="space-y-1">
                          <span className="text-xs font-semibold tabular-nums text-slate-500 dark:text-[#94A3B8]">
                            {sec.index}. {sec.measureLabel[lang]}
                          </span>
                          <h2
                            className={`font-display text-xl font-semibold ${theme.textStrong}`}
                          >
                            {sec.title[lang]}
                          </h2>
                        </div>
                        {lang === 'fr' && (
                          <span
                            className={`font-arabic text-2xl font-bold leading-none shrink-0 ${theme.text}`}
                          >
                            {sec.arabicTitle}
                          </span>
                        )}
                      </div>

                      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {sec.description[lang]}
                      </p>

                      {sec.letters && (
                        <div dir="rtl" className="flex flex-wrap gap-1.5 pt-1">
                          {sec.letters.map((char) => (
                            <span
                              key={char}
                              className={`min-w-[38px] h-10 px-2.5 rounded-md border text-xl font-arabic leading-none inline-flex items-center justify-center ${theme.bgSubtle} ${theme.border} ${theme.textStrong}`}
                            >
                              {char}
                            </span>
                          ))}
                        </div>
                      )}

                      {sec.note && (
                        <div className="p-3.5 rounded-lg border border-amber-300 dark:border-amber-700/70 bg-amber-50/70 dark:bg-amber-950/35 text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
                          <strong className="font-semibold text-amber-950 dark:text-amber-200">
                            {t.notePrefix}{' '}
                          </strong>
                          {sec.note[lang]}
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-slate-700/70 space-y-3">
                      {sec.examples.map((ex) => (
                        <div key={ex.arabic} className="space-y-0.5">
                          <p className="font-arabic text-2xl text-slate-950 dark:text-[#F8FAFC]">
                            {ex.arabic}
                          </p>
                          {lang === 'fr' ? (
                            <>
                              <p className="text-xs font-medium text-slate-700 dark:text-slate-200">
                                {ex.transliteration}
                              </p>
                              <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
                                « {ex.translation.fr} » · {ex.surahRef.fr}
                              </p>
                            </>
                          ) : (
                            <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
                              {ex.translation.ar} · {ex.surahRef.ar}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )
      )}

      {/* Subtle Bottom Action Prompt */}
      <section className="pt-6 border-t border-slate-200 dark:border-slate-700/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <p className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
            {t.readyForQuizTitle}
          </p>
          <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
            {t.readyForQuizSubModule(activeModMeta.questionCount)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onStartModuleQuiz(activeModule)}
          className="px-5 py-2.5 text-sm font-medium text-white dark:text-slate-950 bg-slate-900 dark:bg-emerald-400 rounded-lg hover:bg-slate-800 dark:hover:bg-emerald-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-emerald-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0F172A]"
        >
          {t.goToQuizBtn} ({activeModMeta.questionCount})
        </button>
      </section>
    </div>
  );
}
