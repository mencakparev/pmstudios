"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useLenis } from "lenis/react";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { cn } from "@/lib/cn";
import { buttonStyles } from "@/components/ui/Button";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { LocaleToggle } from "./LocaleToggle";

const SECTION_IDS = ["services", "whyUs", "process", "contact"] as const;

export function Nav() {
  const { dict } = useLocale();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useLenis((lenis) => {
    setScrolled(lenis.scroll > 8);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const linkHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500",
        scrolled ? "border-border bg-background/70 backdrop-blur-md" : "border-transparent bg-transparent"
      )}
    >
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 text-foreground" aria-label="P&M Studios — Home">
          <Logo />
          <span className="text-sm font-medium tracking-wide">P&M Studios</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {SECTION_IDS.map((id) => (
            <a
              key={id}
              href={linkHref(id)}
              className="text-sm text-muted transition-colors duration-200 hover:text-foreground"
            >
              {dict.nav.links[id]}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <LocaleToggle />
          <a href={linkHref("contact")} className={buttonStyles("secondary", "sm")}>
            {dict.nav.cta}
          </a>
        </div>

        <button
          type="button"
          className="flex items-center justify-center text-foreground lg:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? dict.nav.menuClose : dict.nav.menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      {menuOpen && (
        <div className="border-t border-border bg-background/95 backdrop-blur-md lg:hidden">
          <Container className="flex flex-col gap-6 py-8">
            <nav className="flex flex-col gap-5" aria-label="Primary">
              {SECTION_IDS.map((id) => (
                <a
                  key={id}
                  href={linkHref(id)}
                  className="text-lg text-foreground"
                  onClick={() => setMenuOpen(false)}
                >
                  {dict.nav.links[id]}
                </a>
              ))}
            </nav>
            <div className="flex items-center justify-between">
              <LocaleToggle />
              <a
                href={linkHref("contact")}
                className={buttonStyles("primary", "sm")}
                onClick={() => setMenuOpen(false)}
              >
                {dict.nav.cta}
              </a>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
