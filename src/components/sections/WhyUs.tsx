"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const EASE = [0.16, 1, 0.3, 1] as const;

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export function WhyUs() {
  const { dict } = useLocale();

  return (
    <section
      id="whyUs"
      aria-label={dict.whyUs.heading}
      className="border-t border-border py-20 sm:py-28 lg:py-[160px]"
    >
      <Container className="flex flex-col gap-16">
        <div className="flex flex-col gap-6 lg:max-w-2xl">
          <SectionHeading kicker={dict.whyUs.kicker} heading={dict.whyUs.heading} />
          <p className="text-balance text-lg leading-relaxed text-muted">{dict.whyUs.intro}</p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
        >
          {dict.whyUs.pillars.map((pillar) => (
            <motion.div
              key={pillar.title}
              variants={item}
              className="flex flex-col gap-2 border-l border-border pl-5"
            >
              <h3 className="text-base font-medium text-foreground">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{pillar.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
