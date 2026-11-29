import { useState } from 'react';
import { AlertTriangle, ArrowUpRight, Info } from 'lucide-react';
import { COMPARATIVE_ROWS } from '../data/noonMeemData';
import { RULE_THEMES } from '../data/tajwidModules';
import { ComparativeColumnEntry, ContextType, RuleFamily } from '../types/tajwid';

interface MemoSheetProps {
  onInspectLetter: (context: ContextType, letterChar: string) => void;
  onStartQuiz: () => void;
}

type GhunnaFilter = 'all' | 'with_ghunna' | 'without_ghunna';

export function MemoSheet({ onInspectLetter, onStartQuiz }: MemoSheetProps) {
  const [ghunnaFilter, setGhunnaFilter] = useState<GhunnaFilter>('all');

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
        aria-label="Lettres concernées — cliquez pour explorer"
      >
        {letters.map((char) => (
          <button
            key={`${context}-${char}`}
            type="button"
            onClick={() => onInspectLetter(context, char)}
            title={`Explorer la lettre ${char}`}
            className={`min-w-[40px] h-10 px-2.5 rounded-md border text-xl font-arabic leading-none flex items-center justify-center transition-colors duration-150 ${theme.bgSubtle} ${theme.border} ${theme.textStrong} hover:bg-white hover:border-slate-400 focus-visible:outline-none focus-visible:ring-2 ${theme.activeRing}`}
          >
            {char}
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Editorial Intro & Interactive Filter Bar */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
        <div className="max-w-2xl space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span>Module 01</span>
            <span aria-hidden="true">·</span>
            <span>Fiche mémo comparative</span>
            <span aria-hidden="true">·</span>
            <span>Cliquez sur une lettre pour l’explorer</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950 text-balance">
            Noon Sakinah (<span className="font-arabic text-3xl sm:text-4xl font-normal">نْ</span>), Tanween (<span className="font-arabic text-3xl sm:text-4xl font-normal">ــًـٍـٌ</span>) &amp; Meem Sakinah (<span className="font-arabic text-3xl sm:text-4xl font-normal">مْ</span>)
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Comparez ligne par ligne les quatre familles de règles afin de distinguer immédiatement la prononciation, les lettres déclencheuses et la présence d’une ghunna de 2 temps.
          </p>
        </div>

        {/* Interactive Ghunna Highlight Filter */}
        <div className="flex flex-col sm:items-end gap-2 shrink-0">
          <span className="text-xs font-medium text-slate-500">
            Filtrer par nasalisation (Ghunna)
          </span>
          <div
            role="group"
            aria-label="Filtrer par ghunna"
            className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200/80"
          >
            {(
              [
                { id: 'all', label: 'Toutes' },
                { id: 'with_ghunna', label: 'Avec ghunna (2 temps)' },
                { id: 'without_ghunna', label: 'Sans ghunna' },
              ] as const
            ).map((option) => {
              const active = ghunnaFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setGhunnaFilter(option.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                    active
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Coherent Color Legend (Unboxed typography + clean square swatch) */}
      <div
        aria-label="Code couleur par règle"
        className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600"
      >
        <span className="font-semibold text-slate-800">Code couleur :</span>
        {(['izhar', 'idgham', 'ikhfa', 'iqlab'] as RuleFamily[]).map((family) => {
          const theme = RULE_THEMES[family];
          return (
            <div key={family} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`w-2.5 h-2.5 rounded-xs ${theme.swatch}`}
              />
              <span className="font-semibold text-slate-900">{theme.labelFr}</span>
              <span aria-hidden="true" className="text-slate-300">
                /
              </span>
              <span className="font-arabic text-base leading-none text-slate-700">
                {theme.labelAr}
              </span>
            </div>
          );
        })}
      </div>

      {/* Aligned Comparative Table */}
      <section aria-label="Tableau comparatif des règles" className="space-y-6">
        {/* Desktop Column Headers */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-6 px-1">
          <div className="flex items-baseline justify-between pb-3 border-b-2 border-slate-900">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-950">
                Noon Sakinah &amp; Tanween
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                4 règles · 28 lettres réparties (6 + 6 + 15 + 1)
              </p>
            </div>
            <span className="font-arabic text-3xl text-slate-800 leading-none">
              نْ · ــًـٍـٌ
            </span>
          </div>

          <div className="flex items-baseline justify-between pb-3 border-b-2 border-slate-900">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-950">
                Meem Sakinah
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                3 règles labiales · 28 lettres réparties (26 + 1 + 1)
              </p>
            </div>
            <span className="font-arabic text-3xl text-slate-800 leading-none">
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
                className="bg-white border border-slate-200 rounded-xl overflow-hidden"
              >
                {/* Row Family Banner */}
                <div
                  className={`px-5 sm:px-6 py-3.5 border-t-2 border-b border-slate-200 flex items-center justify-between gap-4 ${theme.borderTop} ${theme.bgSubtle}`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-semibold tabular-nums text-slate-500">
                      {row.index}.
                    </span>
                    <h3 className={`font-display text-lg font-semibold ${theme.textStrong}`}>
                      {row.titleFr}
                    </h3>
                  </div>
                  <span
                    className={`font-arabic text-2xl font-bold leading-none ${theme.text}`}
                  >
                    {row.titleAr}
                  </span>
                </div>

                {/* Aligned 2-Column Comparison Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
                  {/* Column 1: Noon Sakinah & Tanween */}
                  <div
                    className={`p-5 sm:p-6 flex flex-col justify-between transition-opacity duration-200 ${
                      noonDimmed ? 'opacity-35' : 'opacity-100'
                    }`}
                  >
                    <div className="space-y-4">
                      {/* Column Context Kicker (always visible on mobile, subtle context on desktop) */}
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-slate-700">
                          Noon Sakinah (نْ) &amp; Tanween (ــًـٍـٌ)
                        </span>
                        <span>{row.noon.lettersCountLabel}</span>
                      </div>

                      {/* Rule Title & Ghunna Metadata */}
                      <div>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className={`text-base font-semibold ${theme.textStrong}`}>
                            {row.noon.ruleName}
                          </h4>
                          <span className="font-arabic text-xl text-slate-600 leading-none">
                            {row.noon.arabicName}
                          </span>
                        </div>
                        <p className="text-xs font-medium text-slate-600 mt-1">
                          Ghunna :{' '}
                          <span className="text-slate-900 font-semibold">
                            {row.noon.ghunnaSummary}
                          </span>
                        </p>
                      </div>

                      <p className="text-sm text-slate-700 leading-relaxed">
                        {row.noon.description}
                      </p>

                      {/* Direct Letters List */}
                      {row.noon.letters &&
                        renderLetterButtons(row.noon.letters, 'noon', row.family)}

                      {/* Sub-groups (for Idgham with/without ghunna) */}
                      {row.noon.subGroups && (
                        <div className="space-y-4 pt-1">
                          {row.noon.subGroups.map((group) => {
                            const groupDimmed =
                              (ghunnaFilter === 'with_ghunna' && !group.ghunna) ||
                              (ghunnaFilter === 'without_ghunna' && group.ghunna);
                            return (
                              <div
                                key={group.title}
                                className={`pt-3 border-t border-slate-100 transition-opacity duration-200 ${
                                  groupDimmed ? 'opacity-35' : 'opacity-100'
                                }`}
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <p className="text-xs font-semibold text-slate-900">
                                    {group.title}
                                  </p>
                                  {group.mnemonic && (
                                    <span className="text-xs text-slate-500">
                                      Mnémonique :{' '}
                                      <span className="font-arabic text-lg text-slate-900">
                                        {group.mnemonic}
                                      </span>
                                    </span>
                                  )}
                                </div>
                                {renderLetterButtons(group.letters, 'noon', row.family)}
                                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-xs text-slate-600">
                                  <span className="font-arabic text-2xl text-slate-950">
                                    {group.example.arabic}
                                  </span>
                                  <span>
                                    <em className="not-italic font-medium text-slate-800">
                                      {group.example.transliteration}
                                    </em>{' '}
                                    · « {group.example.translation} » ·{' '}
                                    {group.example.surahRef}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Standard Examples */}
                      {row.noon.examples && (
                        <div className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {row.noon.examples.map((ex) => (
                            <div key={ex.arabic} className="space-y-0.5">
                              <p className="font-arabic text-2xl text-slate-950">
                                {ex.arabic}
                              </p>
                              <p className="text-xs text-slate-700 font-medium">
                                {ex.transliteration}
                              </p>
                              <p className="text-xs text-slate-500">
                                « {ex.translation} » · {ex.surahRef}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Exception / Alert Callout (No border-l-4, clean all-around hairline border) */}
                      {row.noon.callout && (
                        <div className="mt-4 p-4 rounded-lg border border-blue-200 bg-blue-50/50 space-y-2.5">
                          <div className="flex items-start gap-2.5">
                            <Info
                              className="w-4 h-4 text-blue-800 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <div className="space-y-1">
                              <p className="text-xs font-semibold text-blue-950">
                                {row.noon.callout.title}
                              </p>
                              <p className="text-xs text-slate-700 leading-relaxed">
                                {row.noon.callout.body}
                              </p>
                            </div>
                          </div>
                          {row.noon.callout.examplesArabic && (
                            <div
                              dir="rtl"
                              className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1"
                            >
                              {row.noon.callout.examplesArabic.map((word) => (
                                <div
                                  key={word.arabic}
                                  className="text-center py-1.5 px-2 bg-white rounded border border-blue-100"
                                >
                                  <p className="font-arabic text-xl text-slate-950 leading-snug">
                                    {word.arabic}
                                  </p>
                                  <p
                                    dir="ltr"
                                    className="text-[11px] text-slate-500 mt-0.5"
                                  >
                                    {word.transliteration}
                                  </p>
                                </div>
                              ))}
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
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                          <span className="font-semibold text-slate-700">
                            Meem Sakinah (مْ)
                          </span>
                          <span>{row.meem.lettersCountLabel}</span>
                        </div>

                        <div>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className={`text-base font-semibold ${theme.textStrong}`}>
                              {row.meem.ruleName}
                            </h4>
                            <span className="font-arabic text-xl text-slate-600 leading-none">
                              {row.meem.arabicName}
                            </span>
                          </div>
                          <p className="text-xs font-medium text-slate-600 mt-1">
                            Ghunna :{' '}
                            <span className="text-slate-900 font-semibold">
                              {row.meem.ghunnaSummary}
                            </span>
                          </p>
                        </div>

                        <p className="text-sm text-slate-700 leading-relaxed">
                          {row.meem.description}
                        </p>

                        {row.meem.letters ? (
                          renderLetterButtons(row.meem.letters, 'meem', row.family)
                        ) : (
                          <div className="pt-1">
                            <button
                              type="button"
                              onClick={() => onInspectLetter('meem', 'و')}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:text-emerald-950 underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded"
                            >
                              <span>Voir les 26 lettres dans l’Explorateur</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        )}

                        {row.meem.examples && (
                          <div className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {row.meem.examples.map((ex) => (
                              <div key={ex.arabic} className="space-y-0.5">
                                <p className="font-arabic text-2xl text-slate-950">
                                  {ex.arabic}
                                </p>
                                <p className="text-xs text-slate-700 font-medium">
                                  {ex.transliteration}
                                </p>
                                <p className="text-xs text-slate-500">
                                  « {ex.translation} » · {ex.surahRef}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Alert Callout for Waw & Fa */}
                        {row.meem.callout && (
                          <div className="mt-4 p-4 rounded-lg border border-amber-300 bg-amber-50/70 space-y-2.5">
                            <div className="flex items-start gap-2.5">
                              <AlertTriangle
                                className="w-4 h-4 text-amber-800 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <div className="space-y-1">
                                <p className="text-xs font-semibold text-amber-950">
                                  {row.meem.callout.title}
                                </p>
                                <p className="text-xs text-slate-800 leading-relaxed">
                                  {row.meem.callout.body}
                                </p>
                              </div>
                            </div>
                            {row.meem.callout.examplesArabic && (
                              <div className="flex flex-wrap items-center gap-3 pt-1">
                                {row.meem.callout.examplesArabic.map((item, idx) => (
                                  <button
                                    key={item.arabic}
                                    type="button"
                                    onClick={() =>
                                      onInspectLetter('meem', idx === 0 ? 'و' : 'ف')
                                    }
                                    className="flex items-center gap-2.5 px-3 py-1.5 bg-white rounded border border-amber-200 hover:border-amber-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                                  >
                                    <span className="font-arabic text-xl text-slate-950 leading-none">
                                      {item.arabic}
                                    </span>
                                    <span className="text-xs text-slate-600">
                                      {item.transliteration}
                                    </span>
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    /* Greyed-out cell for Row 4 Meem Sakinah (Iqlab) */
                    <div className="p-5 sm:p-6 bg-slate-100/80 flex flex-col items-center justify-center text-center min-h-[200px]">
                      <div className="max-w-sm space-y-2">
                        <p className="text-xs font-medium text-slate-500">
                          Meem Sakinah (مْ)
                        </p>
                        <p className="font-display text-lg font-semibold text-slate-600">
                          {row.meem.ruleName}
                        </p>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          {row.meem.unavailableText}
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

      {/* Subtle Bottom Action Prompt */}
      <section className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <p className="text-sm font-semibold text-slate-900">
            Prêt à tester vos réflexes sur des extraits coraniques ?
          </p>
          <p className="text-xs text-slate-600">
            25 questions vocalisées incluant l’exception Al-Izhar Mutlaq et les lettres de vigilance و et ف.
          </p>
        </div>
        <button
          type="button"
          onClick={onStartQuiz}
          className="px-5 py-2.5 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
        >
          Passer à l’entraînement
        </button>
      </section>
    </div>
  );
}
