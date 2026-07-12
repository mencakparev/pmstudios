"use client";

import { useLocale } from "@/lib/i18n/LocaleContext";

export function SkipLink() {
  const { dict } = useLocale();

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-accent-foreground"
    >
      {dict.nav.skipToContent}
    </a>
  );
}
