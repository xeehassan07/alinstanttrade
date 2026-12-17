"use client";

import { useState } from "react";
import { registerPage } from "@/lib/content";
import { countries } from "@/lib/countries";
import PhoneNumberInput from "./PhoneNumberInput";

const LEAD_ENDPOINT = "https://meridianc-au.com/webactive-gb.php";

const inputCls =
  "w-full rounded-xl border border-border bg-white px-4 py-3.5 text-[15px] text-foreground placeholder:text-muted/50 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20";
const labelCls = "mb-2 block text-sm font-medium text-foreground";

const ERROR_HINTS = [
  "error",
  "failed",
  "fail",
  "invalid",
  "required",
  "incorrect",
  "not found",
  "try again",
  "already exists",
  "not valid",
];

function ShieldIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0 text-emerald-600"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M9.661 2.237a.531.531 0 01.678 0 11.947 11.947 0 007.078 2.749.5.5 0 01.479.425c.069.798.104 1.59.104 2.376 0 4.735-2.687 8.6-6.93 9.993a.522.522 0 01-.34 0C6.487 16.388 3.8 12.523 3.8 7.787c0-.787.035-1.578.104-2.376a.5.5 0 01.48-.425 11.947 11.947 0 007.077-2.749z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function parseJson(raw: string): Record<string, unknown> | null {
  try {
    const value = JSON.parse(raw);
    return value && typeof value === "object" ? value : null;
  } catch {
    return null;
  }
}

/**
 * Returns a human-readable error message, or null when the response looks
 * like a success. Handles JSON error payloads, plain-text and HTML error
 * bodies from the mail endpoint.
 */
function readError(raw: string, ok: boolean): string | null {
  const json = parseJson(raw);

  if (json) {
    const error =
      typeof json.error === "string" && json.error.trim()
        ? json.error.trim()
        : null;
    const failed =
      json.success === false ||
      json.status === "error" ||
      json.status === "failed" ||
      json.status === "fail";

    if (error) return error;
    if (failed) {
      return typeof json.message === "string" && json.message.trim()
        ? json.message.trim()
        : "The request was not accepted. Please try again.";
    }
    return null;
  }

  const text = raw.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

  if (!ok) {
    return text || "Something went wrong. Please try again in a moment.";
  }

  const lower = text.toLowerCase();
  if (ERROR_HINTS.some((hint) => lower.includes(hint))) {
    return text;
  }

  return null;
}

export default function RegisterForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [country, setCountry] = useState("US");
  const [phone, setPhone] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const data = new FormData(event.currentTarget);
    // Build the full international number (dial code + local digits), e.g.
    // GB +44 with "07700 900123" -> "447700900123". Drop a local trunk
    // prefix "0" first so the dial code is not prepended to "07700…".
    const dial = countries.find((c) => c[0] === country)?.[2] ?? 1;
    let digits = phone.replace(/[^\d]/g, "");
    if (digits.startsWith("0")) digits = digits.slice(1);
    const fullPhone = digits.startsWith(String(dial)) ? digits : `${dial}${digits}`;

    const payload = {
      email: String(data.get("email") ?? ""),
      firstName: String(data.get("first_name") ?? ""),
      lastName: String(data.get("last_name") ?? ""),
      phone: fullPhone,
      offerName: "alinstanttrade-site",
      custom1: window.location.hostname,
      custom2: window.location.href,
      custom3: "a",
    };

    try {
      const res = await fetch(LEAD_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const raw = await res.text();
      const error = readError(raw, res.ok);

      if (error) {
        setErrorMessage(error);
        setStatus("error");
        return;
      }

      window.location.href = "/thank-you";
    } catch {
      setErrorMessage("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-10">
      <form onSubmit={handleSubmit} className="space-y-6">
        {status === "error" ? (
          <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {errorMessage}
          </p>
        ) : null}

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="first_name" className={labelCls}>
              {registerPage.labels.firstName}
            </label>
            <input
              id="first_name"
              name="first_name"
              type="text"
              required
              autoComplete="given-name"
              placeholder={registerPage.placeholders.firstName}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="last_name" className={labelCls}>
              {registerPage.labels.lastName}
            </label>
            <input
              id="last_name"
              name="last_name"
              type="text"
              required
              autoComplete="family-name"
              placeholder={registerPage.placeholders.lastName}
              className={inputCls}
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className={labelCls}>
            {registerPage.labels.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={registerPage.placeholders.email}
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="phone" className={labelCls}>
            {registerPage.labels.phone}
          </label>
          <PhoneNumberInput
            id="phone"
            name="phone"
            country={country}
            onCountryChange={setCountry}
            value={phone}
            onValueChange={setPhone}
            placeholder={registerPage.placeholders.phone}
          />
        </div>

        <p className="text-sm leading-relaxed text-muted">
          {registerPage.consent.prefix}
          <a
            href={registerPage.consent.privacy.href}
            className="font-medium text-accent hover:underline"
          >
            {registerPage.consent.privacy.label}
          </a>
          {registerPage.consent.middle}
          <a
            href={registerPage.consent.terms.href}
            className="font-medium text-accent hover:underline"
          >
            {registerPage.consent.terms.label}
          </a>
          {registerPage.consent.suffix}
        </p>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full rounded-xl bg-accent px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-accent-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Submitting..." : registerPage.submit}
        </button>
      </form>

      <div className="mt-8 border-t border-border pt-7">
        <div className="grid gap-4 sm:grid-cols-2">
          {registerPage.trust.map((item) => (
            <div key={item} className="flex items-center gap-2.5 text-sm text-muted">
              <ShieldIcon />
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
