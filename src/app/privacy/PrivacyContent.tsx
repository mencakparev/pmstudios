"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { Container } from "@/components/layout/Container";

const EASE = [0.16, 1, 0.3, 1] as const;

export function PrivacyContent() {
  const { dict } = useLocale();

  return (
    <section aria-label={dict.privacy.heading} className="py-32 sm:py-40">
      <Container className="max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-col gap-4"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{dict.privacy.kicker}</span>
          <h1 className="text-balance text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
            {dict.privacy.heading}
          </h1>
          <p className="font-mono text-xs text-muted">{dict.privacy.updated}</p>
          <p className="max-w-2xl pt-4 text-lg leading-relaxed text-muted">{dict.privacy.intro}</p>
        </motion.div>

        <div className="mt-16 flex flex-col gap-12">
          {dict.privacy.sections.map((section, i) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.05 }}
              className="flex flex-col gap-3 border-t border-border pt-8"
            >
              <h2 className="text-xl font-medium text-foreground">{section.title}</h2>
              <p className="leading-relaxed text-muted">{section.body}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16">
          <Link href="/" className="text-sm text-foreground underline underline-offset-4 hover:text-accent">
            {dict.privacy.back}
          </Link>
        </div>
      </Container>
    </section>
  );
}
