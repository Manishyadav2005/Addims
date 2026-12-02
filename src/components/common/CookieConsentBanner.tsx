import React, { useState } from 'react';
import { getMeasurementId, getStoredConsent, setAnalyticsConsent } from '../../services/analytics';

export const CookieConsentBanner: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(() => {
    if (!getMeasurementId()) return false;
    return getStoredConsent() === null;
  });

  if (!visible) return null;

  const handleChoice = (granted: boolean) => {
    setAnalyticsConsent(granted);
    setVisible(false);
  };

  return (
    <aside
      aria-label="Analytics privacy consent"
      className="fixed bottom-4 left-4 z-50 max-w-sm rounded-2xl bg-slate-950/95 text-white border border-purple-500/30 p-4 shadow-2xl backdrop-blur-xl"
    >
      <p className="text-xs text-slate-200 leading-relaxed mb-3 font-medium">
        ADDIMS uses optional privacy-respecting analytics cookies to measure site performance and improve user experience.
      </p>
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => handleChoice(false)}
          className="px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={() => handleChoice(true)}
          className="px-3.5 py-1.5 rounded-lg text-[11px] font-mono font-bold text-white bg-purple-600 hover:bg-purple-500 transition-colors cursor-pointer"
        >
          Accept Analytics
        </button>
      </div>
    </aside>
  );
};
