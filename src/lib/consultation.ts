/**
 * Private Consultation — shared field definitions and validation.
 * Imported by the client form and by the server action, so the rules are
 * identical on both sides. Contains no secrets and no server-only code.
 */
import { GUEST_OPTIONS, INVESTMENT_OPTIONS, SHOW_INVESTMENT } from "@/content/consultation";

export const FIELD_NAMES = [
  "name",
  "email",
  "phone",
  "date",
  "destination",
  "guests",
  "investment",
  "vision",
] as const;

export type FieldName = (typeof FIELD_NAMES)[number];
export type ConsultationValues = Record<FieldName, string>;
export type FieldErrors = Partial<Record<FieldName, string>>;

/** Honeypot input name. Hidden from people; bots tend to fill it. */
export const HONEYPOT_NAME = "company_website";

export const LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  phone: { max: 25 },
  destination: { max: 120 },
  vision: { min: 20, max: 2000 },
} as const;

/** Order and labels used by the error summary. */
export const FIELD_LABELS: Record<FieldName, string> = {
  name: "Full name",
  email: "Email address",
  phone: "Contact number",
  date: "Tentative wedding date",
  destination: "Preferred destination",
  guests: "Estimated guest count",
  investment: "Estimated wedding investment",
  vision: "Tell us about your vision",
};

export const EMPTY_VALUES: ConsultationValues = {
  name: "",
  email: "",
  phone: "",
  date: "",
  destination: "",
  guests: "",
  investment: "",
  vision: "",
};

export type ConsultationState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      /** Per-field validation messages (server-side validation failed). */
      fieldErrors: FieldErrors;
      /** General, non-field failure, e.g. the enquiry could not be delivered. */
      message?: string;
      /** The values the visitor entered, so nothing is lost on error. */
      values: ConsultationValues;
    };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s().-]+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Read and trim the known fields from FormData, ignoring anything else. */
export function readValues(formData: FormData): ConsultationValues {
  const values = { ...EMPTY_VALUES };
  for (const key of FIELD_NAMES) {
    const raw = formData.get(key);
    values[key] = typeof raw === "string" ? raw.trim() : "";
  }
  if (!SHOW_INVESTMENT) values.investment = "";
  // Normalise internal whitespace in single-line fields.
  values.name = values.name.replace(/\s+/g, " ");
  values.destination = values.destination.replace(/\s+/g, " ");
  return values;
}

/** Today as YYYY-MM-DD, in local time on the client and server time on the server. */
export function todayISO(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function isRealDate(iso: string): boolean {
  if (!DATE_RE.test(iso)) return false;
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

/** Earliest acceptable date: yesterday, to tolerate time-zone differences between visitor and server. */
function earliestDate(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return todayISO(d);
}

export function validateField(field: FieldName, v: ConsultationValues): string | undefined {
  const value = v[field];
  switch (field) {
    case "name":
      if (!value) return "Please enter your full name.";
      if (value.length < LIMITS.name.min) return "Please enter your full name.";
      if (value.length > LIMITS.name.max)
        return `Please keep your name under ${LIMITS.name.max} characters.`;
      return;
    case "email":
      if (!value) return "Please enter your email address.";
      if (value.length > LIMITS.email.max || !EMAIL_RE.test(value))
        return "Please enter a valid email address, for example name@example.com.";
      return;
    case "phone": {
      if (!value) return;
      const digits = value.replace(/\D/g, "").length;
      if (value.length > LIMITS.phone.max || !PHONE_RE.test(value) || digits < 7 || digits > 15)
        return "Please enter a valid contact number, including the country code if outside India.";
      return;
    }
    case "date":
      if (!value) return;
      if (!isRealDate(value)) return "Please enter a valid date.";
      if (value < earliestDate()) return "Please choose a date in the future.";
      return;
    case "destination":
      if (value.length > LIMITS.destination.max)
        return `Please keep the destination under ${LIMITS.destination.max} characters.`;
      return;
    case "guests":
      if (value && !GUEST_OPTIONS.some((o) => o.value === value))
        return "Please choose a guest count from the list.";
      return;
    case "investment":
      if (value && !INVESTMENT_OPTIONS.some((o) => o.value === value))
        return "Please choose an option from the list.";
      return;
    case "vision":
      if (!value) return "Please tell us a little about your vision.";
      if (value.length < LIMITS.vision.min)
        return `Please share a little more — at least ${LIMITS.vision.min} characters.`;
      if (value.length > LIMITS.vision.max)
        return `Please keep your message under ${LIMITS.vision.max} characters.`;
      return;
  }
}

export function validateAll(v: ConsultationValues): FieldErrors {
  const errors: FieldErrors = {};
  for (const field of FIELD_NAMES) {
    const msg = validateField(field, v);
    if (msg) errors[field] = msg;
  }
  return errors;
}

export function labelFor(options: readonly { value: string; label: string }[], value: string) {
  return options.find((o) => o.value === value)?.label ?? "";
}
