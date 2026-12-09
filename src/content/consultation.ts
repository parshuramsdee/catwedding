/**
 * Private Consultation — copy, options and flags.
 * Shared by the form (client) and the server action, so both validate against
 * the same option lists.
 */

/**
 * Whether to ask for an estimated wedding investment.
 * The client has not yet approved its lead-qualification strategy, so the field
 * is always optional; set this to false to remove it entirely (the server then
 * ignores any value sent for it).
 */
export const SHOW_INVESTMENT = true;

/** Official Instagram profile. Unknown yet: the error message names Instagram without a link until set. */
export const INSTAGRAM_URL: string | null = "https://www.instagram.com/catapulttweddings/";

export const CONSULTATION_COPY = {
  eyebrow: "Private consultation",
  title: "Your Story Awaits.",
  supporting: "Tell us a little about the celebration you envision.",
  reassurance: "Every detail you share stays private.",
  optionalNote: "Fields marked (optional) may be left blank.",
  submit: "Begin Your Story",
  submitting: "Sending…",
  summaryTitle: "Please review the following before sending.",
  deliveryError:
    "We couldn't send your enquiry just now. Please try again shortly, or reach us on Instagram.",
  successTitle: "Thank you. Your story has reached us.",
  successBody: "Your enquiry has been received, and the details you shared are with our team.",
} as const;

export type Option = { value: string; label: string };

export const GUEST_OPTIONS: readonly Option[] = [
  { value: "under-100", label: "Under 100" },
  { value: "100-250", label: "100–250" },
  { value: "250-500", label: "250–500" },
  { value: "500-plus", label: "500+" },
  { value: "not-sure", label: "Not sure yet" },
];

/** Placeholder ranges, pending client approval of the lead-qualification strategy. */
export const INVESTMENT_OPTIONS: readonly Option[] = [
  { value: "under-50l", label: "Under ₹50 lakh" },
  { value: "50l-1cr", label: "₹50 lakh – ₹1 crore" },
  { value: "1cr-3cr", label: "₹1 crore – ₹3 crore" },
  { value: "3cr-plus", label: "Above ₹3 crore" },
  { value: "discuss", label: "Prefer to discuss" },
];
