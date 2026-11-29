import { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { UI_STRINGS } from '../data/i18n';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Language } from '../types/tajwid';

interface PWAInstallButtonProps {
  lang: Language;
}

export function PWAInstallButton({ lang }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const t = UI_STRINGS[lang].pwa;

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-900 dark:text-[#F8FAFC] bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-slate-200"
      >
        <Download
          className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300"
          aria-hidden="true"
        />
        <span>{t.installApp}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-900 dark:text-[#F8FAFC] bg-white dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-slate-200"
        >
          <Share
            className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300"
            aria-hidden="true"
          />
          <span>{t.installIOS}</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          >
            <div className="w-full max-w-sm rounded-xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 p-6 shadow-xl space-y-4">
              <div className="flex items-start justify-between gap-4">
                <h3
                  id="ios-install-title"
                  className="font-display text-lg font-semibold text-slate-950 dark:text-[#F8FAFC]"
                >
                  {t.iosModalTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={t.closeBtn}
                  className="p-1 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 dark:focus-visible:ring-slate-200"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <ol className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed">
                <li>
                  {t.iosStep1Prefix}
                  <strong className="text-slate-950 dark:text-white">
                    {t.iosStep1Strong}
                  </strong>
                  {t.iosStep1Suffix}
                </li>
                <li>
                  {t.iosStep2Prefix}
                  <strong className="text-slate-950 dark:text-white">
                    {t.iosStep2Strong}
                  </strong>
                  .
                </li>
                <li>
                  {t.iosStep3Prefix}
                  <strong className="text-slate-950 dark:text-white">
                    {t.iosStep3Strong}
                  </strong>
                  {t.iosStep3Suffix}
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full py-2.5 text-sm font-medium text-white dark:text-slate-950 bg-slate-900 dark:bg-emerald-400 rounded-lg hover:bg-slate-800 dark:hover:bg-emerald-300 transition-colors"
              >
                {t.understoodBtn}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
