"use client";
import { Globe } from "lucide-react";
import { useI18n } from "@/lib/i18n";

interface LanguageToggleProps {
  compact?: boolean;
  className?: string;
}

export default function LanguageToggle({ compact = false, className = "" }: LanguageToggleProps) {
  const { locale, setLocale, t } = useI18n();

  if (compact) {
    return (
      <button
        type="button"
        onClick={() => setLocale(locale === "en" ? "ms" : "en")}
        aria-label={t("settings.language")}
        title={locale === "en" ? "Bahasa Melayu" : "English"}
        className={`flex items-center justify-center w-11 h-11 rounded-xl text-[var(--icon-inactive)] hover:bg-[var(--hover-subtle)] active:scale-95 transition ${className}`}
      >
        <span className="text-[11px] font-bold tracking-wide">{locale === "en" ? "EN" : "MS"}</span>
      </button>
    );
  }

  return (
    <div
      className={`flex items-center gap-1 p-1 rounded-xl ${className}`}
      style={{ backgroundColor: "var(--bg-base)" }}
      role="group"
      aria-label={t("settings.language")}
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all"
        style={{
          backgroundColor: locale === "en" ? "var(--accent-primary)" : "transparent",
          color: locale === "en" ? "var(--text-on-accent)" : "var(--text-muted)",
        }}
        aria-pressed={locale === "en"}
      >
        <Globe className="w-3 h-3" />
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("ms")}
        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all"
        style={{
          backgroundColor: locale === "ms" ? "var(--accent-primary)" : "transparent",
          color: locale === "ms" ? "var(--text-on-accent)" : "var(--text-muted)",
        }}
        aria-pressed={locale === "ms"}
      >
        MS
      </button>
    </div>
  );
}
