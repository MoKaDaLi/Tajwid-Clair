import { ActiveTab } from '../types/tajwid';

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  missedCount: number;
  onStartErrorReview: () => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'memo', label: 'Fiche Mémo' },
  { id: 'quiz', label: 'Entraînement & Quiz' },
  { id: 'explorer', label: 'Explorateur de Lettres' },
  { id: 'chapters', label: 'Chapitres' },
];

export function Header({
  activeTab,
  onSelectTab,
  missedCount,
  onStartErrorReview,
}: HeaderProps) {
  const handlePrimaryAction = () => {
    if (missedCount > 0) {
      onStartErrorReview();
    } else {
      onSelectTab('quiz');
    }
  };

  return (
    <header className="bg-white border-b border-slate-200 md:sticky md:top-0 md:z-30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('memo')}
            className="font-display text-xl font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 rounded"
          >
            Tajwid Clair
          </button>

          {/* Zone 2: Clean single-line text nav links (Desktop) */}
          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-5 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 rounded-sm ${
                    isActive
                      ? 'text-slate-950 font-semibold'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-slate-900"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handlePrimaryAction}
              className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
            >
              {missedCount > 0
                ? `Retravailler (${missedCount})`
                : 'Lancer le quiz'}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Strip (non-sticky on mobile to respect 15% sticky cap) */}
        <nav
          aria-label="Navigation mobile"
          className="md:hidden flex items-center gap-5 overflow-x-auto border-t border-slate-100 -mx-4 px-4"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-3 text-sm whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-slate-950 font-semibold'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-slate-900"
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
