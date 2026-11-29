import { ArrowRight, Award, BookOpen } from 'lucide-react';
import { UI_STRINGS } from '../data/i18n';
import { TAJWID_MODULES } from '../data/tajwidModules';
import { ActiveTab, Language, ModuleId } from '../types/tajwid';

interface ChaptersViewProps {
  lang: Language;
  activeModule: ModuleId;
  onOpenModule: (moduleId: ModuleId, tab?: ActiveTab) => void;
  onStartMockExam: () => void;
}

export function ChaptersView({
  lang,
  activeModule,
  onOpenModule,
  onStartMockExam,
}: ChaptersViewProps) {
  const t = UI_STRINGS[lang].chapters;

  return (
    <div className="space-y-8">
      <section className="max-w-2xl space-y-2 pb-6 border-b border-slate-200 dark:border-slate-700/80">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-[#94A3B8]">
          <span>{t.kicker1}</span>
          <span aria-hidden="true">·</span>
          <span>{t.kicker2}</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950 dark:text-[#F8FAFC] text-balance">
          {t.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed">
          {t.intro}
        </p>
      </section>

      {/* General Mock Exam Banner */}
      <section className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/80 border-t-2 border-t-emerald-700 dark:border-t-emerald-400 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-950 dark:text-[#F8FAFC]">
            {t.mockExamTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8] max-w-2xl leading-relaxed">
            {t.mockExamDesc}
          </p>
        </div>
        <button
          type="button"
          onClick={onStartMockExam}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white dark:text-slate-950 bg-slate-900 dark:bg-emerald-400 rounded-lg hover:bg-slate-800 dark:hover:bg-emerald-300 transition-colors whitespace-nowrap shrink-0"
        >
          <Award className="w-4 h-4" aria-hidden="true" />
          <span>{t.mockExamBtn}</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
        </button>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {TAJWID_MODULES.map((mod) => {
          const isSelected = activeModule === mod.id;
          return (
            <article
              key={mod.id}
              className={`rounded-xl border p-6 flex flex-col justify-between gap-6 bg-white dark:bg-[#1E293B] transition-colors ${
                isSelected
                  ? 'border-slate-400 dark:border-emerald-500/70'
                  : 'border-slate-200 dark:border-slate-700/80'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="font-semibold text-slate-500 dark:text-[#94A3B8] tabular-nums">
                    {t.modulePrefix} {mod.number} ·{' '}
                    <span className="text-emerald-800 dark:text-emerald-300">
                      {t.availableStatus}
                    </span>
                  </span>
                  <BookOpen
                    className="w-4 h-4 text-slate-700 dark:text-slate-300"
                    aria-hidden="true"
                  />
                </div>

                <div className="space-y-1">
                  {lang === 'fr' && (
                    <p className="font-arabic text-2xl text-slate-700 dark:text-slate-300">
                      {mod.arabicTitle}
                    </p>
                  )}
                  <h2 className="font-display text-xl font-semibold text-slate-950 dark:text-[#F8FAFC]">
                    {mod.title[lang]}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
                    {mod.subtitle[lang]}
                  </p>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {mod.summary[lang]}
                </p>

                <ul className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-700/70 text-xs text-slate-600 dark:text-[#94A3B8]">
                  {mod.topics.map((topic) => (
                    <li key={topic.fr} className="flex items-baseline gap-2">
                      <span
                        aria-hidden="true"
                        className="text-slate-400 dark:text-slate-500"
                      >
                        —
                      </span>
                      <span>{topic[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-700/70 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenModule(mod.id, 'memo')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white dark:text-slate-950 bg-slate-900 dark:bg-emerald-400 rounded-lg hover:bg-slate-800 dark:hover:bg-emerald-300 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.openMemoBtn}</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModule(mod.id, 'quiz')}
                  className="px-3.5 py-2 text-xs font-medium text-slate-800 dark:text-[#F8FAFC] bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  {t.quizBtn(mod.questionCount)}
                </button>
                {mod.id === 'noon-meem-sakinah' && (
                  <button
                    type="button"
                    onClick={() => onOpenModule(mod.id, 'explorer')}
                    className="px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
                  >
                    {t.explorerBtn}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
