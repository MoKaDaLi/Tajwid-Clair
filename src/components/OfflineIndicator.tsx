import { WifiOff } from 'lucide-react';
import { UI_STRINGS } from '../data/i18n';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { Language } from '../types/tajwid';

interface OfflineIndicatorProps {
  lang: Language;
}

export function OfflineIndicator({ lang }: OfflineIndicatorProps) {
  const isOnline = useOnlineStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 start-4 z-40 flex items-center gap-2.5 rounded-lg bg-slate-900 dark:bg-[#1E293B] text-white px-4 py-2.5 text-xs font-medium shadow-lg border border-slate-700"
    >
      <WifiOff className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
      <span>{UI_STRINGS[lang].pwa.offlineBanner}</span>
    </div>
  );
}
