"use client";

import { useState } from "react";
import { registerPage } from "@/lib/content";
import CountrySelect from "./CountrySelect";

const inputCls =
  "w-full rounded-xl border border-border bg-white px-4 py-3.5 text-[15px] text-foreground placeholder:text-muted/50 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20";
const labelCls = "mb-2 block text-sm font-medium text-foreground";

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

function CheckIcon() {
  return (
    <svg
      className="mx-auto h-12 w-12 text-emerald-600"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function RegisterForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    // Native HTML validation (required fields, email type and the consent
    // checkbox) runs before this handler. Wire this to your CRM or backend.
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-border bg-white px-6 py-14 text-center shadow-sm sm:px-10">
        <CheckIcon />
        <h2 className="mt-5 text-2xl font-bold tracking-tight text-foreground">
          {registerPage.success.title}
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-muted">
          {registerPage.success.body}
        </p>
        <a
          href="/"
          className="mt-7 inline-flex items-center justify-center rounded-xl bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-2"
        >
          {registerPage.success.back}
        </a>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-10">
      <form onSubmit={handleSubmit} className="space-y-6">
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
          <div className="flex gap-3">
            <CountrySelect />
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder={registerPage.placeholders.phone}
              className={`${inputCls} min-w-0 flex-1`}
            />
          </div>
        </div>

        <div className="flex items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            required
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-border accent-accent"
          />
          <label htmlFor="consent" className="text-sm leading-relaxed text-muted">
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
          </label>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-accent px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-accent-2"
        >
          {registerPage.submit}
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
