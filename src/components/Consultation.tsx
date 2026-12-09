"use client";

import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
  type ReactNode,
  type SelectHTMLAttributes,
} from "react";
import { submitConsultation } from "@/app/actions/consultation";
import {
  CONSULTATION_COPY as COPY,
  GUEST_OPTIONS,
  INSTAGRAM_URL,
  INVESTMENT_OPTIONS,
  SHOW_INVESTMENT,
  type Option,
} from "@/content/consultation";
import {
  EMPTY_VALUES,
  FIELD_LABELS,
  FIELD_NAMES,
  HONEYPOT_NAME,
  LIMITS,
  todayISO,
  validateAll,
  validateField,
  type ConsultationState,
  type ConsultationValues,
  type FieldErrors,
  type FieldName,
} from "@/lib/consultation";
import ArrowUpRight from "./ArrowUpRight";
import styles from "./Consultation.module.css";

const INITIAL_STATE: ConsultationState = { status: "idle" };
const fieldId = (f: FieldName) => `consult-${f}`;
const errorId = (f: FieldName) => `consult-${f}-error`;
const hintId = (f: FieldName) => `consult-${f}-hint`;

const REQUIRED: ReadonlySet<FieldName> = new Set(["name", "email", "vision"]);

const HINTS: Partial<Record<FieldName, string>> = {
  phone: "Include your country code if you are outside India.",
  destination: "A city, a region, or simply “not decided yet”.",
  investment: "Share only if you wish. It helps us shape a first conversation.",
  vision: "The feeling, the setting, the people you picture around you.",
};

/**
 * Private Consultation — enquiry form.
 * Validates on submit (and on blur once a submit has been attempted), sends to
 * the submitConsultation server action, and shows success only after the
 * server confirms the enquiry was delivered.
 */
export default function Consultation() {
  const [state, formAction, pending] = useActionState(submitConsultation, INITIAL_STATE);
  const [values, setValues] = useState<ConsultationValues>(EMPTY_VALUES);
  const [clientErrors, setClientErrors] = useState<FieldErrors | null>(null);
  const [attempted, setAttempted] = useState(false);
  const [summaryErrors, setSummaryErrors] = useState<FieldErrors | null>(null);
  const [focusRequest, setFocusRequest] = useState(0);

  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const serverErrors: FieldErrors = state.status === "error" ? state.fieldErrors : {};
  // Inline messages are live: they update as fields change or lose focus.
  const errors: FieldErrors = clientErrors ?? serverErrors;
  // The summary reflects the last submit attempt only, so it never reflows the
  // form while someone is filling it in (which could move the submit button
  // out from under their pointer).
  const summarySource = summaryErrors ?? serverErrors;
  const errorFields = FIELD_NAMES.filter((f) => summarySource[f]);
  const deliveryMessage =
    state.status === "error" && errorFields.length === 0 && !pending ? state.message : undefined;
  const showSummary = errorFields.length > 0 || Boolean(deliveryMessage);

  // A client-side validation failure asks for focus on the summary.
  useEffect(() => {
    if (focusRequest > 0) summaryRef.current?.focus();
  }, [focusRequest]);

  // Every server response moves focus: to the success heading, or to the summary.
  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
    else if (state.status === "error") summaryRef.current?.focus();
  }, [state]);

  /** Re-check one field and update only its inline message. */
  function recheck(f: FieldName, next: ConsultationValues) {
    const msg = validateField(f, trimmed(next));
    setClientErrors((prev) => {
      const base = { ...(prev ?? serverErrors) };
      if (msg) base[f] = msg;
      else delete base[f];
      return base;
    });
  }

  type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

  function onChange(e: ChangeEvent<Control>) {
    const f = e.currentTarget.name as FieldName;
    const next = { ...values, [f]: e.currentTarget.value };
    setValues(next);
    // While a field shows an error, re-check as the visitor corrects it.
    if (errors[f]) recheck(f, next);
  }

  function onBlur(e: FocusEvent<Control>) {
    if (!attempted) return;
    // Moving straight to the submit button: submit validates everything anyway.
    const to = e.relatedTarget;
    if (to instanceof HTMLButtonElement && to.type === "submit") return;
    recheck(e.currentTarget.name as FieldName, values);
  }

  /*
   * With JavaScript, submission is dispatched by hand rather than through the
   * form's `action`: React resets a form after an action completes, which would
   * wipe the selects on an error. `action={formAction}` stays on the form so it
   * still submits (progressively enhanced) before hydration.
   */
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return; // a submission is already in flight
    setAttempted(true);
    const found = validateAll(trimmed(values));
    if (Object.keys(found).length > 0) {
      setClientErrors(found);
      setSummaryErrors(found);
      setFocusRequest((n) => n + 1);
      return;
    }
    setClientErrors(null);
    setSummaryErrors(null);
    const data = new FormData(e.currentTarget);
    startTransition(() => formAction(data));
  }

  function focusField(f: FieldName) {
    document.getElementById(fieldId(f))?.focus();
  }

  const control = (f: FieldName) => {
    const describedBy = [errors[f] && errorId(f), HINTS[f] && hintId(f)].filter(Boolean).join(" ");
    return {
      id: fieldId(f),
      name: f,
      value: values[f],
      onChange,
      onBlur,
      "aria-invalid": errors[f] ? (true as const) : undefined,
      "aria-describedby": describedBy || undefined,
      "aria-required": REQUIRED.has(f) ? (true as const) : undefined,
    };
  };

  return (
    <section id="consultation" className={styles.section} aria-labelledby="consultation-title">
      <div className={styles.intro}>
        <p className="eyebrow">{COPY.eyebrow}</p>
        <h2 id="consultation-title" className={styles.title}>
          Your Story <em>Awaits.</em>
        </h2>
        <p className={styles.supporting}>{COPY.supporting}</p>
        <p className={styles.reassurance}>
          <LockIcon />
          {COPY.reassurance}
        </p>
      </div>

      <div className={styles.panel}>
        {state.status === "success" ? (
          <div className={styles.success}>
            <span className={styles.successRule} aria-hidden="true" />
            <h3 ref={successRef} tabIndex={-1} className={styles.successTitle}>
              {COPY.successTitle}
            </h3>
            <p className={styles.successBody}>{COPY.successBody}</p>
          </div>
        ) : (
          <form
            className={styles.form}
            action={formAction}
            onSubmit={onSubmit}
            noValidate
            aria-busy={pending || undefined}
            aria-describedby="consult-optional-note"
          >
            <div
              ref={summaryRef}
              tabIndex={-1}
              role="alert"
              className={styles.summary}
              data-shown={showSummary}
              aria-labelledby={showSummary ? "consult-summary-title" : undefined}
            >
              {errorFields.length > 0 ? (
                <>
                  <p id="consult-summary-title" className={styles.summaryTitle}>
                    {COPY.summaryTitle}
                  </p>
                  <ul className={styles.summaryList}>
                    {errorFields.map((f) => (
                      <li key={f}>
                        <a
                          href={`#${fieldId(f)}`}
                          onClick={(e) => {
                            e.preventDefault();
                            focusField(f);
                          }}
                        >
                          {FIELD_LABELS[f]}: {summarySource[f]}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              ) : deliveryMessage ? (
                <p id="consult-summary-title" className={styles.summaryTitle}>
                  {INSTAGRAM_URL ? (
                    <>
                      {deliveryMessage.replace(/Instagram\.$/, "")}
                      <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                        Instagram
                      </a>
                      .
                    </>
                  ) : (
                    deliveryMessage
                  )}
                </p>
              ) : null}
            </div>

            <p id="consult-optional-note" className={styles.note}>
              {COPY.optionalNote}
            </p>

            <div className={styles.grid}>
              <Field f="name" error={errors.name}>
                <input
                  {...control("name")}
                  type="text"
                  autoComplete="name"
                  maxLength={LIMITS.name.max}
                  required
                />
              </Field>

              <Field f="email" error={errors.email}>
                <input
                  {...control("email")}
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  spellCheck={false}
                  maxLength={LIMITS.email.max}
                  required
                />
              </Field>

              <Field f="phone" error={errors.phone}>
                <input
                  {...control("phone")}
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  maxLength={LIMITS.phone.max}
                />
              </Field>

              <Field f="date" error={errors.date}>
                <input
                  {...control("date")}
                  type="date"
                  // Set lazily so the server-rendered markup does not depend on the clock.
                  onFocus={(e) => {
                    e.currentTarget.min = todayISO();
                  }}
                />
              </Field>

              <Field f="destination" error={errors.destination}>
                <input
                  {...control("destination")}
                  type="text"
                  maxLength={LIMITS.destination.max}
                />
              </Field>

              <Field f="guests" error={errors.guests}>
                <Select {...control("guests")} options={GUEST_OPTIONS} />
              </Field>

              {SHOW_INVESTMENT && (
                <Field f="investment" error={errors.investment} wide>
                  <Select {...control("investment")} options={INVESTMENT_OPTIONS} />
                </Field>
              )}

              <Field f="vision" error={errors.vision} wide>
                <textarea
                  {...control("vision")}
                  rows={5}
                  maxLength={LIMITS.vision.max}
                  required
                />
              </Field>
            </div>

            {/* Honeypot: invisible to people and assistive tech; bots tend to fill it. */}
            <div className={styles.trap} aria-hidden="true">
              <label htmlFor="consult-trap">Leave this field empty</label>
              <input
                id="consult-trap"
                type="text"
                name={HONEYPOT_NAME}
                tabIndex={-1}
                autoComplete="off"
                defaultValue=""
              />
            </div>

            <div className={styles.actions}>
              <button type="submit" className={styles.submit} disabled={pending} aria-busy={pending}>
                <span>{pending ? COPY.submitting : COPY.submit}</span>
                {!pending && <ArrowUpRight />}
              </button>
              <p className="visually-hidden" role="status" aria-live="polite">
                {pending ? "Sending your enquiry." : ""}
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

function trimmed(v: ConsultationValues): ConsultationValues {
  const out = { ...v };
  for (const f of FIELD_NAMES) out[f] = out[f].trim();
  return out;
}

function Field({
  f,
  error,
  wide,
  children,
}: {
  f: FieldName;
  error?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  const hint = HINTS[f];
  return (
    <div className={styles.field} data-wide={wide || undefined} data-invalid={error ? true : undefined}>
      <label htmlFor={fieldId(f)} className={styles.label}>
        {FIELD_LABELS[f]}
        {!REQUIRED.has(f) && <span className={styles.optional}> (optional)</span>}
      </label>
      {children}
      <div className={styles.messages}>
        {error && (
          <p id={errorId(f)} className={styles.error}>
            <span aria-hidden="true" className={styles.errorMark} />
            {error}
          </p>
        )}
        {hint && (
          <p id={hintId(f)} className={styles.hint}>
            {hint}
          </p>
        )}
      </div>
    </div>
  );
}

function Select({
  options,
  ...props
}: { options: readonly Option[] } & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <span className={styles.selectWrap}>
      <select {...props}>
        <option value="">Select</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </span>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
      <rect x="3" y="7" width="10" height="7.5" rx="0.5" fill="none" stroke="currentColor" />
      <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="currentColor" />
    </svg>
  );
}
