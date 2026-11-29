import { useMemo, useState } from 'react';
import { AlertTriangle, Info, Volume2 } from 'lucide-react';
import { ARABIC_LETTERS } from '../data/noonMeemData';
import { RULE_THEMES } from '../data/tajwidModules';
import { ContextType, RuleFamily } from '../types/tajwid';

interface LetterExplorerProps {
  context: ContextType;
  selectedChar: string;
  onChangeContext: (context: ContextType) => void;
  onSelectChar: (char: string) => void;
}

type FamilyFilter = 'all' | RuleFamily;

export function LetterExplorer({
  context,
  selectedChar,
  onChangeContext,
  onSelectChar,
}: LetterExplorerProps) {
  const [familyFilter, setFamilyFilter] = useState<FamilyFilter>('all');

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
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
        <div className="max-w-2xl space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Module 01</span>
            <span aria-hidden="true">·</span>
            <span>Alphabet arabe complet (28 lettres)</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950 text-balance">
            Explorateur de Lettres
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Choisissez d’abord la lettre d’origine, puis cliquez sur n’importe quelle lettre de l’alphabet arabe pour découvrir instantanément la règle, la ghunna et un exemple coranique précis.
          </p>
        </div>

        {/* Context Switcher: Noon Sakinah / Tanween vs Meem Sakinah */}
        <div className="flex flex-col sm:items-end gap-2 shrink-0">
          <span className="text-xs font-medium text-slate-500">
            1. Sélectionner la lettre de départ
          </span>
          <div
            role="group"
            aria-label="Choisir Noon Sakinah ou Meem Sakinah"
            className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200"
          >
            <button
              type="button"
              onClick={() => handleContextChange('noon')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                context === 'noon'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Noon Sakinah / Tanween{' '}
              <span className="font-arabic text-lg ml-1">نْ</span>
            </button>
            <button
              type="button"
              onClick={() => handleContextChange('meem')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                context === 'meem'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Meem Sakinah{' '}
              <span className="font-arabic text-lg ml-1">مْ</span>
            </button>
          </div>
        </div>
      </section>

      {/* Two-Zone Educational Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Zone (7 cols): Interactive 28-Letter Keyboard */}
        <section
          aria-label="Clavier des 28 lettres arabes"
          className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                2. Cliquer sur la lettre qui suit{' '}
                {context === 'noon' ? 'نْ / ــًـٍـٌ' : 'مْ'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Ordre alphabétique arabe (de droite à gauche)
              </p>
            </div>

            {/* Family Filter Buttons */}
            <div
              role="group"
              aria-label="Filtrer les lettres par règle"
              className="flex flex-wrap items-center gap-1"
            >
              <button
                type="button"
                onClick={() => setFamilyFilter('all')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  familyFilter === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Toutes (28)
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
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`w-2 h-2 rounded-xs ${theme.swatch}`}
                      />
                      <span>
                        {theme.labelFr} ({count})
                      </span>
                    </button>
                  );
                }
              )}
            </div>
          </div>

          {/* 28 Arabic Letters Grid (Natural RTL reading flow) */}
          <div
            dir="rtl"
            className="grid grid-cols-4 sm:grid-cols-7 gap-2.5"
          >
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
                  className={`relative min-h-[76px] p-2 rounded-lg border-t-2 border transition-all duration-150 flex flex-col items-center justify-center gap-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                    isSelected
                      ? `${theme.bgSoft} ${theme.border} ${theme.borderTop} ring-2 ${theme.activeRing} ring-offset-1`
                      : `bg-white border-slate-200 ${theme.borderTop} ${theme.hoverBg} hover:border-slate-300`
                  } ${isDimmed ? 'opacity-25' : 'opacity-100'}`}
                >
                  {hasSpecialNote && (
                    <span
                      title={detail.specialNote?.title}
                      className="absolute top-1 left-1.5 text-[10px] font-bold text-amber-700"
                      aria-label="Note particulière"
                    >
                      !
                    </span>
                  )}
                  <span
                    className={`font-arabic text-2xl sm:text-[26px] leading-tight ${
                      isSelected ? theme.textStrong : 'text-slate-950'
                    }`}
                  >
                    {entry.displayChar}
                  </span>
                  <span
                    dir="ltr"
                    className="text-[11px] font-medium text-slate-500 truncate max-w-full"
                  >
                    {entry.nameFr.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Subtle Guide Line */}
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              La barre supérieure colorée indique instantanément la famille de règle.
            </span>
            <span>
              <strong className="font-semibold text-amber-800">!</strong> signale une alerte ou exception.
            </span>
          </div>
        </section>

        {/* Right Zone (5 cols): Instant Rule Pedagogical Inspector */}
        <aside
          aria-live="polite"
          className={`lg:col-span-5 bg-white border border-slate-200 border-t-2 ${activeTheme.borderTop} rounded-xl p-5 sm:p-6 space-y-6`}
        >
          {/* Encounter Visual Formula */}
          <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-100">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Rencontre sélectionnée
              </p>
              <h3 className="font-display text-xl font-semibold text-slate-950 mt-0.5">
                {selectedEntry.nameFr}{' '}
                <span className="font-arabic text-2xl font-normal text-slate-700 ml-1">
                  ({selectedEntry.displayChar})
                </span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Point d’articulation : {selectedEntry.makhrajShort}
              </p>
            </div>

            <div
              dir="rtl"
              className="px-4 py-2 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center gap-2.5 shrink-0"
            >
              <span className="font-arabic text-3xl text-slate-700 leading-none">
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
              <p className="text-xs font-medium text-slate-500">
                Règle applicable
              </p>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mt-1">
                <p className={`font-display text-2xl font-semibold ${activeTheme.textStrong}`}>
                  {activeDetail.ruleName}
                </p>
                <span className={`font-arabic text-2xl ${activeTheme.text}`}>
                  {activeDetail.arabicName}
                </span>
              </div>
            </div>

            {/* Explicit Ghunna Indicator with 2-Beat Visual Cadence */}
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Volume2
                  className={`w-4 h-4 shrink-0 ${
                    activeDetail.hasGhunna ? activeTheme.text : 'text-slate-400'
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Nasalisation (Ghunna)
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    {activeDetail.hasGhunna
                      ? 'Oui — 2 temps (harakatayn)'
                      : 'Non — Sans ghunna prolongée'}
                  </p>
                </div>
              </div>

              {/* 2-Beat Visual Cadence Meter */}
              <div
                aria-hidden="true"
                className="flex items-center gap-1.5 shrink-0"
                title={
                  activeDetail.hasGhunna
                    ? 'Durée de 2 temps'
                    : 'Pas de prolongation nasale'
                }
              >
                <span
                  className={`h-2.5 w-6 rounded-xs ${
                    activeDetail.hasGhunna ? activeTheme.swatch : 'bg-slate-200'
                  }`}
                />
                <span
                  className={`h-2.5 w-6 rounded-xs ${
                    activeDetail.hasGhunna ? activeTheme.swatch : 'bg-slate-200'
                  }`}
                />
              </div>
            </div>

            {/* Explanation & Articulation Tip */}
            <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
              <p>{activeDetail.explanation}</p>
              <div className="pt-2 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-900 mb-1">
                  Conseil de prononciation
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {activeDetail.articulationTip}
                </p>
              </div>
            </div>

            {/* Special Alert / Exception Box */}
            {activeDetail.specialNote && (
              <div
                className={`p-3.5 rounded-lg border flex items-start gap-2.5 ${
                  activeDetail.specialNote.kind === 'alert'
                    ? 'border-amber-300 bg-amber-50/70'
                    : 'border-blue-200 bg-blue-50/60'
                }`}
              >
                {activeDetail.specialNote.kind === 'alert' ? (
                  <AlertTriangle
                    className="w-4 h-4 text-amber-800 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <Info
                    className="w-4 h-4 text-blue-800 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                )}
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold text-slate-950">
                    {activeDetail.specialNote.title}
                  </p>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {activeDetail.specialNote.body}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Authentic Quranic Example */}
          <div className="pt-5 border-t border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold text-slate-700">
                Exemple coranique
              </span>
              <span>{activeDetail.example.surahRef}</span>
            </div>
            <div className="py-4 px-4 rounded-lg bg-[#F8F9FA] border border-slate-200/80 text-center space-y-1.5">
              <p className="font-arabic text-4xl text-slate-950">
                {activeDetail.example.arabic}
              </p>
              <p className="text-sm font-medium text-slate-800">
                {activeDetail.example.transliteration}
              </p>
              <p className="text-xs text-slate-500">
                « {activeDetail.example.translation} »
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
