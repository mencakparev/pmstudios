"use client";

import Link from "next/link";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { Container } from "./Container";
import { Logo } from "./Logo";

const EMAIL = "info@pmstudios.sk";
const PHONE_DISPLAY = "+421 907 319 616";
const PHONE_HREF = "+421907319616";

export function Footer() {
  const { dict } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-10 py-16 sm:flex-row sm:items-start sm:justify-between sm:py-20">
        <div className="flex flex-col gap-3">
          <Link href="/" className="flex items-center gap-2.5 text-foreground" aria-label="P&M Studios — Home">
            <Logo />
            <span className="text-sm font-medium tracking-wide">P&M Studios</span>
          </Link>
          <p className="max-w-xs text-sm text-muted">{dict.footer.tagline}</p>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <a href={`mailto:${EMAIL}`} className="text-muted transition-colors duration-200 hover:text-foreground">
            {EMAIL}
          </a>
          <a href={`tel:${PHONE_HREF}`} className="text-muted transition-colors duration-200 hover:text-foreground">
            {PHONE_DISPLAY}
          </a>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <Link href="/privacy" className="text-muted transition-colors duration-200 hover:text-foreground">
            {dict.footer.privacy}
          </Link>
          <span className="font-mono text-xs text-muted/70">
            © {year} P&M Studios. {dict.footer.rights}
          </span>
        </div>
      </Container>
    </footer>
  );
}
