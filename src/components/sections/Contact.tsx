"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, LoaderCircle } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { validateContactForm, type ContactFormErrors } from "@/lib/validation";

const EASE = [0.16, 1, 0.3, 1] as const;

type Status = "idle" | "submitting" | "success" | "error";

const initialForm = { name: "", email: "", company: "", message: "", consent: false };

const inputClass =
  "w-full rounded-lg border border-border bg-surface/40 px-4 py-3 text-sm text-foreground transition-colors duration-200 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent";

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-sm text-muted">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} role="alert" className="text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export function Contact() {
  const { dict } = useLocale();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [honeypot, setHoneypot] = useState("");

  const nameId = useId();
  const emailId = useId();
  const companyId = useId();
  const messageId = useId();
  const consentId = useId();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (honeypot) return;

    const result = validateContactForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.data, website: honeypot }),
      });
      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.ok) {
        if (data?.errors) setErrors(data.errors);
        setStatus("error");
        return;
      }

      setStatus("success");
      setForm(initialForm);
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <section
        id="contact"
        aria-label={dict.contact.heading}
        className="border-t border-border py-20 sm:py-28 lg:py-[160px]"
      >
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex max-w-xl flex-col items-start gap-4 rounded-2xl border border-border bg-surface/60 p-10"
          >
            <CheckCircle2 className="h-8 w-8 text-accent" strokeWidth={1.5} />
            <p className="text-lg text-foreground">{dict.contact.form.success}</p>
          </motion.div>
        </Container>
      </section>
    );
  }

  return (
    <section
      id="contact"
      aria-label={dict.contact.heading}
      className="border-t border-border py-20 sm:py-28 lg:py-[160px]"
    >
      <Container className="grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-col gap-8"
        >
          <SectionHeading kicker={dict.contact.kicker} heading={dict.contact.heading} />
          <p className="max-w-sm text-lg leading-relaxed text-muted">{dict.contact.body}</p>
          <div className="flex flex-col gap-4 pt-2">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                {dict.contact.emailLabel}
              </span>
              <a
                href="mailto:info@pmstudios.sk"
                className="text-sm text-foreground transition-colors duration-200 hover:text-accent"
              >
                info@pmstudios.sk
              </a>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                {dict.contact.phoneLabel}
              </span>
              <a
                href="tel:+421907319616"
                className="text-sm text-foreground transition-colors duration-200 hover:text-accent"
              >
                +421 907 319 616
              </a>
            </div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-5"
        >
          <div className="sr-only" aria-hidden="true">
            <input
              type="text"
              name="company-website"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <Field
            label={dict.contact.form.name}
            htmlFor={nameId}
            error={errors.name && dict.contact.form.errors[errors.name]}
          >
            <input
              id={nameId}
              type="text"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? `${nameId}-error` : undefined}
              className={cn(inputClass, errors.name && "border-red-400/60 focus:border-red-400 focus:ring-red-400")}
            />
          </Field>

          <Field
            label={dict.contact.form.email}
            htmlFor={emailId}
            error={errors.email && dict.contact.form.errors[errors.email]}
          >
            <input
              id={emailId}
              type="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? `${emailId}-error` : undefined}
              className={cn(inputClass, errors.email && "border-red-400/60 focus:border-red-400 focus:ring-red-400")}
            />
          </Field>

          <Field
            label={dict.contact.form.company}
            htmlFor={companyId}
            error={errors.company && dict.contact.form.errors[errors.company]}
          >
            <input
              id={companyId}
              type="text"
              value={form.company}
              onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
              className={inputClass}
            />
          </Field>

          <Field
            label={dict.contact.form.message}
            htmlFor={messageId}
            error={errors.message && dict.contact.form.errors[errors.message]}
          >
            <textarea
              id={messageId}
              rows={5}
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? `${messageId}-error` : undefined}
              className={cn(inputClass, "resize-none", errors.message && "border-red-400/60 focus:border-red-400 focus:ring-red-400")}
            />
          </Field>

          <div className="flex flex-col gap-2">
            <label htmlFor={consentId} className="flex items-start gap-3 text-sm text-muted">
              <input
                id={consentId}
                type="checkbox"
                checked={form.consent}
                onChange={(e) => setForm((f) => ({ ...f, consent: e.target.checked }))}
                aria-invalid={!!errors.consent}
                aria-describedby={errors.consent ? `${consentId}-error` : undefined}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-border bg-surface text-accent accent-accent"
              />
              <span>
                {dict.contact.form.consent}{" "}
                <Link
                  href="/privacy"
                  className="text-foreground underline underline-offset-4 transition-colors hover:text-accent"
                >
                  {dict.contact.form.consentLink}
                </Link>
                .
              </span>
            </label>
            {errors.consent && (
              <p id={`${consentId}-error`} role="alert" className="text-xs text-red-400">
                {dict.contact.form.errors[errors.consent]}
              </p>
            )}
          </div>

          {status === "error" && (
            <p role="alert" className="text-sm text-red-400">
              {dict.contact.form.error}
            </p>
          )}

          <Button type="submit" disabled={status === "submitting"} className="mt-2 self-start">
            {status === "submitting" ? (
              <>
                <LoaderCircle className="h-4 w-4 animate-spin" />
                {dict.contact.form.submitting}
              </>
            ) : (
              dict.contact.form.submit
            )}
          </Button>
        </motion.form>
      </Container>
    </section>
  );
}
