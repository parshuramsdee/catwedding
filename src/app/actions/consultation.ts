"use server";

import { CONSULTATION_COPY, GUEST_OPTIONS, INVESTMENT_OPTIONS } from "@/content/consultation";
import {
  HONEYPOT_NAME,
  labelFor,
  readValues,
  validateAll,
  type ConsultationState,
} from "@/lib/consultation";

const DELIVERY_TIMEOUT_MS = 8000;

/**
 * Receives a Private Consultation enquiry.
 *
 * Success is returned ONLY when the enquiry was delivered to the lead endpoint
 * (CONSULTATION_WEBHOOK_URL) and that endpoint answered with a 2xx status. With
 * no endpoint configured, or on any delivery failure, the visitor sees an honest
 * error and keeps everything they typed.
 *
 * Privacy: submitted values are never logged. Only generic failure reasons are.
 */
export async function submitConsultation(
  _prev: ConsultationState,
  formData: FormData,
): Promise<ConsultationState> {
  const values = readValues(formData);

  // Honeypot filled: almost certainly a bot. Do not forward, do not reveal the trap.
  const trap = formData.get(HONEYPOT_NAME);
  if (typeof trap === "string" && trap.trim() !== "") {
    return { status: "success" };
  }

  const fieldErrors = validateAll(values);
  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", fieldErrors, values };
  }

  const failure: ConsultationState = {
    status: "error",
    fieldErrors: {},
    message: CONSULTATION_COPY.deliveryError,
    values,
  };

  const endpoint = process.env.CONSULTATION_WEBHOOK_URL;
  if (!endpoint) {
    console.error("[consultation] not delivered: CONSULTATION_WEBHOOK_URL is not configured");
    return failure;
  }

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const secret = process.env.CONSULTATION_WEBHOOK_SECRET;
  if (secret) headers.Authorization = `Bearer ${secret}`;

  const payload = {
    type: "consultation_enquiry",
    source: "catapultweddings-website",
    submittedAt: new Date().toISOString(),
    enquiry: {
      fullName: values.name,
      email: values.email,
      phone: values.phone || null,
      tentativeDate: values.date || null,
      preferredDestination: values.destination || null,
      guestCount: values.guests ? labelFor(GUEST_OPTIONS, values.guests) : null,
      investment: values.investment ? labelFor(INVESTMENT_OPTIONS, values.investment) : null,
      vision: values.vision,
    },
  };

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(DELIVERY_TIMEOUT_MS),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error(`[consultation] not delivered: endpoint responded ${res.status}`);
      return failure;
    }
    return { status: "success" };
  } catch (err) {
    const reason =
      err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError")
        ? "timed out"
        : "network error";
    console.error(`[consultation] not delivered: ${reason}`);
    return failure;
  }
}
