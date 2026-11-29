import { useMemo, useState } from 'react';
import { AlertTriangle, Info, Volume2 } from 'lucide-react';
import { UI_STRINGS } from '../data/i18n';
import { ARABIC_LETTERS } from '../data/noonMeemData';
import { RULE_THEMES } from '../data/tajwidModules';
import { ContextType, Language, RuleFamily } from '../types/tajwid';

interface LetterExplorerProps {
  lang: Language;
  context: ContextType;
  selectedChar: string;
  onChangeContext: (context: ContextType) => void;
  onSelectChar: (char: string) => void;
}

type FamilyFilter = 'all' | RuleFamily;

export function LetterExplorer({
  lang,
  context,
  selectedChar,
  onChangeContext,
  onSelectChar,
}: LetterExplorerProps) {
  const [familyFilter, setFamilyFilter] = useState<FamilyFilter>('all');
  const t = UI_STRINGS[lang].explorer;

  const selectedEntry = useMemo(
    () =>
      ARABIC_LETTERS.find((l) => l.char === selectedChar) ?? ARABIC_LETTERS[0],
    [selectedChar]
  );

  const activeDetail =
    context === 'noon' ? selectedEntry.noon : selectedEntry.meem;
  const activeTheme = RULE_THEMES[activeDetail.family];

  const counts = useMemo(() => {
    const map: Record<RuleFamily, number> = {
      izhar: 0,
      idgham: 0,
      ikhfa: 0,
      iqlab: 0,
    };
    for (const letter of ARABIC_LETTERS) {
      const fam = context === 'noon' ? letter.noon.family : letter.meem.family;
      map[fam] += 1;
    }
    return map;
  }, [context]);

  const handleContextChange = (nextContext: ContextType) => {
    onChangeContext(nextContext);
    if (nextContext === 'meem' && familyFilter === 'iqlab') {
      setFamilyFilter('all');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header & Context Selector */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-700/80">
        <div className="max-w-2xl space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
            <span>{UI_STRINGS[lang].chapters.modulePrefix} 01</span>
            <span aria-hidden="true">·</span>
            <span>{t.kicker}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950 dark:text-[#F8FAFC] text-balance">
            {t.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed">
            {t.intro}
          </p>
        </div>

        {/* Context Switcher: Noon Sakinah / Tanween vs Meem Sakinah */}
        <div className="flex flex-col sm:items-end gap-2 shrink-0">
          <span className="text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
            {t.step1Label}
          </span>
          <div
            role="group"
            aria-label={t.step1Label}
            className="inline-flex items-center p-1 bg-slate-100 dark:bg-[#1E293B] rounded-lg border border-slate-200 dark:border-slate-700"
          >
            <button
              type="button"
              onClick={() => handleContextChange('noon')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-slate-200 ${
                context === 'noon'
                  ? 'bg-white dark:bg-[#0F172A] text-slate-950 dark:text-[#F8FAFC] shadow-xs'
                  : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-[#F8FAFC]'
              }`}
            >
              {t.noonBtn}{' '}
              <span className="font-arabic text-lg ms-1">نْ</span>
            </button>
            <button
              type="button"
              onClick={() => handleContextChange('meem')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-slate-200 ${
                context === 'meem'
                  ? 'bg-white dark:bg-[#0F172A] text-slate-950 dark:text-[#F8FAFC] shadow-xs'
                  : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-[#F8FAFC]'
              }`}
            >
              {t.meemBtn}{' '}
              <span className="font-arabic text-lg ms-1">مْ</span>
            </button>
          </div>
        </div>
      </section>

      {/* Two-Zone Educational Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Interactive 28-Letter Keyboard */}
        <section
          aria-label={t.kicker}
          className="lg:col-span-7 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/80 rounded-xl p-5 sm:p-6 space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                {t.step2Prefix}{' '}
                <span className="font-arabic text-lg">
                  {context === 'noon' ? 'نْ / ــًـٍـٌ' : 'مْ'}
                </span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-[#94A3B8] mt-0.5">
                {t.alphabetOrderHint}
              </p>
            </div>

            {/* Family Filter Buttons */}
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => setFamilyFilter('all')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  familyFilter === 'all'
                    ? 'bg-slate-900 dark:bg-emerald-400 text-white dark:text-slate-950'
                    : 'text-slate-600 dark:text-[#94A3B8] hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {t.filterAll}
              </button>
              {(['izhar', 'idgham', 'ikhfa', 'iqlab'] as RuleFamily[]).map(
                (fam) => {
                  const count = counts[fam];
                  if (count === 0) return null;
                  const theme = RULE_THEMES[fam];
                  const active = familyFilter === fam;
                  return (
                    <button
                      key={fam}
                      type="button"
                      onClick={() => setFamilyFilter(fam)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                        active
                          ? 'bg-slate-900 dark:bg-emerald-400 text-white dark:text-slate-950'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`w-2 h-2 rounded-xs ${theme.swatch}`}
                      />
                      <span>
                        {theme.label[lang]} ({count})
                      </span>
                    </button>
                  );
                }
              )}
            </div>
          </div>

          {/* 28 Arabic Letters Grid (Always Natural RTL reading flow) */}
          <div dir="rtl" className="grid grid-cols-4 sm:grid-cols-7 gap-2.5">
            {ARABIC_LETTERS.map((entry) => {
              const detail = context === 'noon' ? entry.noon : entry.meem;
              const theme = RULE_THEMES[detail.family];
              const isSelected = entry.char === selectedEntry.char;
              const isDimmed =
                familyFilter !== 'all' && detail.family !== familyFilter;
              const hasSpecialNote = Boolean(detail.specialNote);

              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => onSelectChar(entry.char)}
                  aria-pressed={isSelected}
                  className={`relative min-h-[76px] p-2 rounded-lg border-t-2 border transition-all duration-150 flex flex-col items-center justify-center gap-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-slate-200 ${
                    isSelected
                      ? `${theme.bgSoft} ${theme.border} ${theme.borderTop} ring-2 ${theme.activeRing} ring-offset-1 dark:ring-offset-[#1E293B]`
                      : `bg-white dark:bg-[#0F172A] border-slate-200 dark:border-slate-700/80 ${theme.borderTop} ${theme.hoverBg} hover:border-slate-300 dark:hover:border-slate-600`
                  } ${isDimmed ? 'opacity-25' : 'opacity-100'}`}
                >
                  {hasSpecialNote && (
                    <span
                      title={detail.specialNote?.title[lang]}
                      className="absolute top-1 left-1.5 text-[10px] font-bold text-amber-700 dark:text-amber-300"
                    >
                      !
                    </span>
                  )}
                  <span
                    className={`font-arabic text-2xl sm:text-[26px] leading-tight ${
                      isSelected
                        ? theme.textStrong
                        : 'text-slate-950 dark:text-[#F8FAFC]'
                    }`}
                  >
                    {entry.displayChar}
                  </span>
                  <span
                    dir={lang === 'ar' ? 'rtl' : 'ltr'}
                    className="text-[11px] font-medium text-slate-500 dark:text-[#94A3B8] truncate max-w-full"
                  >
                    {lang === 'ar'
                      ? entry.nameAr
                      : entry.nameFr.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-700/70 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-[#94A3B8]">
            <span>{t.keyboardTip}</span>
            <span>
              <strong className="font-semibold text-amber-800 dark:text-amber-300">
                !
              </strong>{' '}
              {t.alertLegend}
            </span>
          </div>
        </section>

        {/* Instant Rule Pedagogical Inspector */}
        <aside
          aria-live="polite"
          className={`lg:col-span-5 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/80 border-t-2 ${activeTheme.borderTop} rounded-xl p-5 sm:p-6 space-y-6`}
        >
          {/* Encounter Visual Formula */}
          <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-700/70">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
                {t.selectedEncounter}
              </p>
              <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-[#F8FAFC] mt-0.5">
                {lang === 'ar' ? selectedEntry.nameAr : selectedEntry.nameFr}{' '}
                <span className="font-arabic text-2xl font-normal text-slate-700 dark:text-slate-300 ms-1">
                  ({selectedEntry.displayChar})
                </span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-[#94A3B8] mt-1">
                {t.makhrajPrefix} {selectedEntry.makhrajShort[lang]}
              </p>
            </div>

            <div
              dir="rtl"
              className="px-4 py-2 rounded-lg bg-slate-50 dark:bg-[#0F172A] border border-slate-200/80 dark:border-slate-700 flex items-center gap-2.5 shrink-0"
            >
              <span className="font-arabic text-3xl text-slate-700 dark:text-slate-300 leading-none">
                {context === 'noon' ? 'نْ' : 'مْ'}
              </span>
              <span className="text-xs font-semibold text-slate-400">+</span>
              <span
                className={`font-arabic text-3xl font-bold leading-none ${activeTheme.textStrong}`}
              >
                {selectedEntry.char}
              </span>
            </div>
          </div>

          {/* Rule Classification & Ghunna Cadence */}
          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
                {t.applicableRule}
              </p>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mt-1">
                <p
                  className={`font-display text-2xl font-semibold ${activeTheme.textStrong}`}
                >
                  {activeDetail.ruleName[lang]}
                </p>
                {lang === 'fr' && (
                  <span className={`font-arabic text-2xl ${activeTheme.text}`}>
                    {activeDetail.arabicName}
                  </span>
                )}
              </div>
            </div>

            {/* Explicit Ghunna Indicator with 2-Beat Visual Cadence */}
            <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#0F172A] border border-slate-200/80 dark:border-slate-700 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Volume2
                  className={`w-4 h-4 shrink-0 ${
                    activeDetail.hasGhunna
                      ? activeTheme.text
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
                    {t.ghunnaLabel}
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                    {activeDetail.hasGhunna ? t.ghunnaYesFull : t.ghunnaNoFull}
                  </p>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="flex items-center gap-1.5 shrink-0"
              >
                <span
                  className={`h-2.5 w-6 rounded-xs ${
                    activeDetail.hasGhunna
                      ? activeTheme.swatch
                      : 'bg-slate-200 dark:bg-slate-700'
                  }`}
                />
                <span
                  className={`h-2.5 w-6 rounded-xs ${
                    activeDetail.hasGhunna
                      ? activeTheme.swatch
                      : 'bg-slate-200 dark:bg-slate-700'
                  }`}
                />
              </div>
            </div>

            {/* Explanation & Articulation Tip */}
            <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <p>{activeDetail.explanation[lang]}</p>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-700/70">
                <p className="text-xs font-semibold text-slate-900 dark:text-[#F8FAFC] mb-1">
                  {t.pronunciationTipTitle}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                  {activeDetail.articulationTip[lang]}
                </p>
              </div>
            </div>

            {/* Special Alert / Exception Box */}
            {activeDetail.specialNote && (
              <div
                className={`p-3.5 rounded-lg border flex items-start gap-2.5 ${
                  activeDetail.specialNote.kind === 'alert'
                    ? 'border-amber-300 dark:border-amber-700/70 bg-amber-50/70 dark:bg-amber-950/35'
                    : 'border-blue-200 dark:border-blue-800/70 bg-blue-50/60 dark:bg-blue-950/35'
                }`}
              >
                {activeDetail.specialNote.kind === 'alert' ? (
                  <AlertTriangle
                    className="w-4 h-4 text-amber-800 dark:text-amber-300 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <Info
                    className="w-4 h-4 text-blue-800 dark:text-blue-300 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                )}
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold text-slate-950 dark:text-[#F8FAFC]">
                    {activeDetail.specialNote.title[lang]}
                  </p>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {activeDetail.specialNote.body[lang]}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Authentic Quranic Example */}
          <div className="pt-5 border-t border-slate-200 dark:border-slate-700/80 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-[#94A3B8]">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                {t.quranicExampleTitle}
              </span>
              <span>{activeDetail.example.surahRef[lang]}</span>
            </div>
            <div className="py-4 px-4 rounded-lg bg-[#F8F9FA] dark:bg-[#0F172A] border border-slate-200/80 dark:border-slate-700 text-center space-y-1.5">
              <p className="font-arabic text-4xl text-slate-950 dark:text-[#F8FAFC]">
                {activeDetail.example.arabic}
              </p>
              {lang === 'fr' ? (
                <>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    {activeDetail.example.transliteration}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
                    « {activeDetail.example.translation.fr} »
                  </p>
                </>
              ) : (
                <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
                  {activeDetail.example.translation.ar}
                </p>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
