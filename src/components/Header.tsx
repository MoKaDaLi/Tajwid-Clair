import { Moon, Sun } from 'lucide-react';
import { UI_STRINGS } from '../data/i18n';
import { ActiveTab, Language, ThemeMode } from '../types/tajwid';

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  missedCount: number;
  onStartErrorReview: () => void;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Header({
  activeTab,
  onSelectTab,
  missedCount,
  onStartErrorReview,
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const t = UI_STRINGS[lang];

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'memo', label: t.nav.memo },
    { id: 'quiz', label: t.nav.quiz },
    { id: 'explorer', label: t.nav.explorer },
    { id: 'chapters', label: t.nav.chapters },
  ];

  const handlePrimaryAction = () => {
    if (missedCount > 0) {
      onStartErrorReview();
    } else {
      onSelectTab('quiz');
    }
  };

  return (
    <header className="bg-white dark:bg-[#1E293B] border-b border-slate-200 dark:border-slate-700/80 md:sticky md:top-0 md:z-30 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('memo')}
            className="font-display text-xl font-semibold tracking-tight text-slate-900 dark:text-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-slate-200 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1E293B] rounded"
          >
            {t.brandName}
          </button>

          {/* Zone 2: Clean single-line text nav links (Desktop) */}
          <nav
            aria-label={t.nav.primaryNavAria}
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-5 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-slate-200 rounded-sm ${
                    isActive
                      ? 'text-slate-950 dark:text-[#F8FAFC] font-semibold'
                      : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-slate-900 dark:bg-emerald-400"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Top-right Control Bar (FR / عربي + Sun/Moon + Primary Action) */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Language Switcher: FR | عربي */}
            <div
              role="group"
              aria-label={t.controls.languageAria}
              dir="ltr"
              className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700"
            >
              <button
                type="button"
                onClick={() => onChangeLang('fr')}
                aria-pressed={lang === 'fr'}
                className={`min-h-[34px] px-2.5 py-1 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-slate-200 ${
                  lang === 'fr'
                    ? 'bg-white dark:bg-[#1E293B] text-slate-950 dark:text-[#F8FAFC] shadow-xs'
                    : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-[#F8FAFC]'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('ar')}
                aria-pressed={lang === 'ar'}
                className={`min-h-[34px] px-2.5 py-1 text-sm font-arabic font-bold leading-none rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-slate-200 ${
                  lang === 'ar'
                    ? 'bg-white dark:bg-[#1E293B] text-slate-950 dark:text-[#F8FAFC] shadow-xs'
                    : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-[#F8FAFC]'
                }`}
              >
                عربي
              </button>
            </div>

            {/* Sun / Moon Theme Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark'
                  ? t.controls.switchToLight
                  : t.controls.switchToDark
              }
              title={
                theme === 'dark'
                  ? t.controls.switchToLight
                  : t.controls.switchToDark
              }
              className="w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F172A] text-slate-700 dark:text-amber-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-slate-200"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            {/* Primary Action Button (Desktop / Tablet) */}
            <button
              type="button"
              onClick={handlePrimaryAction}
              className="hidden sm:inline-flex items-center px-3.5 py-2 text-xs font-medium text-white dark:text-slate-950 bg-slate-900 dark:bg-emerald-400 rounded-lg hover:bg-slate-800 dark:hover:bg-emerald-300 active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-emerald-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1E293B]"
            >
              {missedCount > 0
                ? t.controls.reviewErrors(missedCount)
                : t.controls.launchQuiz}
            </button>
          </div>
        </div>

        {/* Tablet & Mobile Navigation Strip (non-sticky on mobile to respect 15% sticky cap) */}
        <nav
          aria-label={t.nav.mobileNavAria}
          className="lg:hidden flex items-center gap-5 overflow-x-auto border-t border-slate-100 dark:border-slate-800 -mx-4 px-4 sm:-mx-6 sm:px-6"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-3 text-sm whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-slate-950 dark:text-[#F8FAFC] font-semibold'
                    : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-950 dark:hover:text-[#F8FAFC]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-slate-900 dark:bg-emerald-400"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
