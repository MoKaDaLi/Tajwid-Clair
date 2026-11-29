import { ArrowRight, BookOpen, Lock } from 'lucide-react';
import { TAJWID_MODULES } from '../data/tajwidModules';
import { ActiveTab } from '../types/tajwid';

interface ChaptersViewProps {
  onOpenModuleTab: (tab: ActiveTab) => void;
}

export function ChaptersView({ onOpenModuleTab }: ChaptersViewProps) {
  return (
    <div className="space-y-8">
      <section className="max-w-2xl space-y-2 pb-6 border-b border-slate-200">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <span>Architecture modulaire</span>
          <span aria-hidden="true">·</span>
          <span>Programme progressif de Tajwid</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950 text-balance">
          Chapitres de Tajwid
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Chaque chapitre combine une fiche mémo synthétique, un entraînement coranique ciblé et un outil d’exploration interactif. Commencez par le module fondamental sur le Noon Sakinah, le Tanween et le Meem Sakinah.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {TAJWID_MODULES.map((mod) => {
          const isAvailable = mod.status === 'available';
          return (
            <article
              key={mod.id}
              className={`rounded-xl border p-6 flex flex-col justify-between gap-6 ${
                isAvailable
                  ? 'bg-white border-slate-300'
                  : 'bg-slate-50/70 border-slate-200 text-slate-500'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="font-semibold text-slate-500 tabular-nums">
                    Module {mod.number} ·{' '}
                    <span
                      className={
                        isAvailable ? 'text-emerald-800' : 'text-slate-500'
                      }
                    >
                      {isAvailable ? 'Disponible' : 'Prochainement'}
                    </span>
                  </span>
                  {isAvailable ? (
                    <BookOpen
                      className="w-4 h-4 text-slate-700"
                      aria-hidden="true"
                    />
                  ) : (
                    <Lock className="w-4 h-4 text-slate-400" aria-hidden="true" />
                  )}
                </div>

                <div className="space-y-1">
                  <p className="font-arabic text-2xl text-slate-700">
                    {mod.arabicTitle}
                  </p>
                  <h2
                    className={`font-display text-xl font-semibold ${
                      isAvailable ? 'text-slate-950' : 'text-slate-700'
                    }`}
                  >
                    {mod.title}
                  </h2>
                  <p className="text-xs text-slate-500">{mod.subtitle}</p>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {mod.summary}
                </p>

                <ul className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
                  {mod.topics.map((topic) => (
                    <li key={topic} className="flex items-baseline gap-2">
                      <span aria-hidden="true" className="text-slate-400">
                        —
                      </span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {isAvailable ? (
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenModuleTab('memo')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Ouvrir la Fiche Mémo</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModuleTab('quiz')}
                    className="px-3.5 py-2 text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                  >
                    Quiz ({mod.questionCount} questions)
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModuleTab('explorer')}
                    className="px-3.5 py-2 text-xs font-medium text-slate-700 hover:text-slate-950 transition-colors whitespace-nowrap shrink-0"
                  >
                    Explorateur
                  </button>
                </div>
              ) : (
                <div className="pt-4 border-t border-slate-200/70 text-xs text-slate-500">
                  Structure prête pour l’ajout de ce chapitre.
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
