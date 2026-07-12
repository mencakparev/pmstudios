export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  message: string;
  consent: boolean;
}

export type ContactFieldError = "required" | "invalid" | "tooShort" | "tooLong";
export type ContactFormErrors = Partial<Record<keyof ContactFormData, ContactFieldError>>;

export type ContactValidationResult =
  | { valid: true; data: ContactFormData }
  | { valid: false; errors: ContactFormErrors };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(input: unknown): ContactValidationResult {
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const errors: ContactFormErrors = {};

  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  const email = typeof raw.email === "string" ? raw.email.trim() : "";
  const company = typeof raw.company === "string" ? raw.company.trim() : "";
  const message = typeof raw.message === "string" ? raw.message.trim() : "";
  const consent = raw.consent === true;

  if (!name) errors.name = "required";
  else if (name.length > 120) errors.name = "tooLong";

  if (!email) errors.email = "required";
  else if (email.length > 200) errors.email = "tooLong";
  else if (!EMAIL_RE.test(email)) errors.email = "invalid";

  if (company.length > 160) errors.company = "tooLong";

  if (!message) errors.message = "required";
  else if (message.length < 10) errors.message = "tooShort";
  else if (message.length > 5000) errors.message = "tooLong";

  if (!consent) errors.consent = "required";

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: { name, email, company: company || undefined, message, consent },
  };
}
