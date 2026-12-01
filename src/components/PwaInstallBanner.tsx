"use client";

import { useEffect, useState } from "react";
import { Download, Share, X } from "lucide-react";
import { usePwaInstall } from "@/hooks/usePwaInstall";

const DISMISS_KEY = "palminsight_install_dismissed";

export default function PwaInstallBanner() {
  const { canPrompt, isInstalled, isIOS, isMobile, install } = usePwaInstall();
  const [ready, setReady] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [installing, setInstalling] = useState(false);

  useEffect(() => {
    const wasDismissed = sessionStorage.getItem(DISMISS_KEY) === "true";
    queueMicrotask(() => {
      setReady(true);
      if (wasDismissed) setDismissed(true);
    });
  }, []);

  const handleDismiss = () => {
    sessionStorage.setItem(DISMISS_KEY, "true");
    setDismissed(true);
  };

  const handleInstall = async () => {
    setInstalling(true);
    const outcome = await install();
    setInstalling(false);
    if (outcome !== "unavailable") handleDismiss();
  };

  const show = ready && !dismissed && !isInstalled && isMobile && (canPrompt || isIOS);
  if (!show) return null;

  return (
    <div role="status" aria-label="Install PalmInsight app" className="fixed bottom-20 left-4 right-4 z-50 md:left-auto md:right-4 md:w-96 animate-slide-up">
      <div className="bg-[var(--bg-card)] border border-[var(--accent-primary-border)] rounded-2xl p-5 shadow-2xl shadow-black/50">
        <div className="flex items-start justify-between gap-2 mb-4">
          <div className="flex items-start gap-3">
            <span className="text-2xl" aria-hidden="true">🌿</span>
            <div>
              <h3 className="text-theme font-bold text-sm">Install PalmInsight</h3>
              {isIOS ? (
                <p className="text-[var(--text-secondary)] text-xs mt-1 leading-relaxed">
                  Tap <Share className="inline w-3.5 h-3.5 align-text-bottom" aria-hidden="true" /> Share, then{" "}
                  <span className="font-semibold text-theme">“Add to Home Screen”</span> to install this app.
                </p>
              ) : (
                <p className="text-[var(--text-secondary)] text-xs mt-1 leading-relaxed">
                  Install this app on your home screen for quick access in the field.
                </p>
              )}
            </div>
          </div>
          <button onClick={handleDismiss} aria-label="Dismiss install prompt" className="p-1.5 -mr-1 -mt-1 rounded-lg text-[var(--text-secondary)] hover:bg-white/10 transition-colors shrink-0">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex gap-3 justify-end">
          <button
            onClick={handleDismiss}
            aria-label="Dismiss install prompt"
            className="px-4 py-2 text-[var(--text-secondary)] hover:text-theme text-sm font-medium transition-colors"
          >
            Not Now
          </button>
          {!isIOS && canPrompt && (
            <button
              onClick={handleInstall}
              disabled={installing}
              aria-label="Install PalmInsight app"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-[#1a1200] text-sm font-medium rounded-lg transition-colors"
            >
              <Download className="w-4 h-4" />
              {installing ? "Installing..." : "Install App"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
