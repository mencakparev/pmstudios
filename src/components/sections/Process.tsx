"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const EASE = [0.16, 1, 0.3, 1] as const;

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export function Process() {
  const { dict } = useLocale();

  return (
    <section
      id="process"
      aria-label={dict.process.heading}
      className="border-t border-border py-20 sm:py-28 lg:py-[160px]"
    >
      <Container className="flex flex-col gap-16">
        <SectionHeading kicker={dict.process.kicker} heading={dict.process.heading} />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4"
        >
          {dict.process.steps.map((step) => (
            <motion.div key={step.number} variants={item} className="flex flex-col gap-4">
              <span className="font-mono text-sm text-accent">{step.number}</span>
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-medium text-foreground">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
