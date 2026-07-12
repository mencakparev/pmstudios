"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { Container } from "@/components/layout/Container";
import { Globe } from "@/components/globe/Globe";
import { buttonStyles } from "@/components/ui/Button";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const { dict } = useLocale();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const y = reducedMotion ? 0 : rawY;

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28"
    >
      <Container className="grid items-center gap-16 lg:grid-cols-2 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="flex flex-col gap-8"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{dict.hero.kicker}</span>
          <h1 className="text-balance text-[clamp(2.75rem,2rem+4vw,5.5rem)] font-medium leading-[1.05] tracking-tight text-foreground">
            {dict.hero.headline}
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-muted">{dict.hero.body}</p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a href="#contact" className={buttonStyles("primary", "md")}>
              {dict.hero.primaryCta}
            </a>
            <a href="#services" className={buttonStyles("secondary", "md")}>
              {dict.hero.secondaryCta}
            </a>
          </div>
        </motion.div>

        <motion.div
          style={{ y }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
          className="relative h-[380px] sm:h-[460px] lg:h-[620px]"
        >
          <Globe />
        </motion.div>
      </Container>
    </section>
  );
}
