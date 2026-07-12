"use client";

import { motion } from "framer-motion";
import { Palette, CodeXml, Building2, CalendarClock, Workflow, Sparkles, type LucideIcon } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

const ICONS: LucideIcon[] = [Palette, CodeXml, Building2, CalendarClock, Workflow, Sparkles];
const EASE = [0.16, 1, 0.3, 1] as const;

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export function Services() {
  const { dict } = useLocale();

  return (
    <section id="services" aria-label={dict.services.heading} className="py-20 sm:py-28 lg:py-[160px]">
      <Container className="flex flex-col gap-16">
        <SectionHeading kicker={dict.services.kicker} heading={dict.services.heading} />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {dict.services.items.map((service, i) => {
            const Icon = ICONS[i];
            return (
              <motion.div key={service.title} variants={item}>
                <Card className="flex h-full flex-col gap-5">
                  <Icon className="h-6 w-6 text-accent" strokeWidth={1.5} />
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-medium text-foreground">{service.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">{service.description}</p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
