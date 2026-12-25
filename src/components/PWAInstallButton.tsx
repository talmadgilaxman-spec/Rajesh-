import React, { useState } from 'react';
import { Download, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'primary' | 'subtle' | 'footer';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'primary' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    const styleClass =
      variant === 'footer'
        ? 'inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap shrink-0'
        : variant === 'subtle'
        ? 'inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0F2942] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0'
        : 'inline-flex items-center gap-2 rounded-xl bg-[#0284C7] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0369A1] transition-colors whitespace-nowrap shrink-0';

    return (
      <button type="button" onClick={install} className={styleClass}>
        <Download className="w-4 h-4 shrink-0" />
        <span>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    const iosStyleClass =
      variant === 'footer'
        ? 'inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap shrink-0'
        : 'inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0F2942] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0';

    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={iosStyleClass}
        >
          <Smartphone className="w-4 h-4 shrink-0" />
          <span>Install on iOS</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#091B2C]/55 p-4"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 space-y-4 text-[#0F2942]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 id="ios-install-title" className="font-display text-lg font-bold">
                  Install SmileCare on iPhone or iPad
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close installation guide"
                  className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#0F2942]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="font-mono text-xs font-bold text-[#0284C7] mt-0.5">1.</span>
                  <span>
                    Tap the <strong className="inline-flex items-center gap-1 text-[#0F2942]"><Share className="w-3.5 h-3.5" /> Share</strong> button in your Safari toolbar.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono text-xs font-bold text-[#0284C7] mt-0.5">2.</span>
                  <span>
                    Scroll down and tap <strong className="text-[#0F2942]">Add to Home Screen</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono text-xs font-bold text-[#0284C7] mt-0.5">3.</span>
                  <span>
                    Tap <strong className="text-[#0F2942]">Add</strong> to launch SmileCare offline anytime.
                  </span>
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full rounded-lg bg-[#0F2942] py-2.5 text-sm font-semibold text-white hover:bg-[#173A5E] transition-colors"
              >
                Got It
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
