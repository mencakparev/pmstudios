"use client";

import { useLocale } from "@/lib/i18n/LocaleContext";
import { localeLabels, type Locale } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/cn";

const LOCALES: Locale[] = ["en", "sk"];

export function LocaleToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useLocale();

  return (
    <div
      className={cn("flex items-center gap-1 font-mono text-xs tracking-wide", className)}
      role="group"
      aria-label="Language"
    >
      {LOCALES.map((loc, i) => (
        <div key={loc} className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setLocale(loc)}
            aria-pressed={locale === loc}
            className={cn(
              "rounded-full px-2 py-1 transition-colors duration-200",
              locale === loc ? "text-foreground" : "text-muted hover:text-foreground"
            )}
          >
            {localeLabels[loc]}
          </button>
          {i < LOCALES.length - 1 && (
            <span className="text-border" aria-hidden="true">
              /
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
