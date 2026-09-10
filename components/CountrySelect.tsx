"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { countries, flagEmoji } from "@/lib/countries";

/**
 * Country dial-code selector. Shows a compact "flag + code" button, opens a
 * searchable list of "flag + name + code", and auto-selects the visitor's
 * country from their IP (with a browser-locale fallback). The selected code is
 * submitted via a hidden input.
 */
export default function CountrySelect() {
  const [code, setCode] = useState("US");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);

  // Auto-select from IP, falling back to the browser locale.
  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);

    async function detectCountry() {
      try {
        const res = await fetch("https://ipwho.is/", {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("lookup failed");
        const data = await res.json();
        const detected =
          typeof data?.country_code === "string"
            ? data.country_code.toUpperCase()
            : null;
        if (!cancelled && detected && countries.some((c) => c.code === detected)) {
          setCode(detected);
        }
      } catch {
        const region = (navigator.language || "en-US").split("-")[1];
        const fallback = region?.toUpperCase();
        if (!cancelled && fallback && countries.some((c) => c.code === fallback)) {
          setCode(fallback);
        }
      } finally {
        clearTimeout(timer);
      }
    }

    detectCountry();
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  // Close on outside click or Escape.
  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const selected = countries.find((c) => c.code === code) ?? countries[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return countries;
    return countries.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dial.includes(q) ||
        c.code.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div ref={rootRef} className="relative shrink-0 self-stretch">
      <input type="hidden" name="country_code" value={code} />

      <button
        type="button"
        onClick={() => {
          setOpen((o) => !o);
          setQuery("");
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Country code"
        className="flex h-full items-center gap-2 rounded-xl border border-border bg-white px-4 py-3 text-sm font-medium text-foreground outline-none transition hover:border-accent/60 focus:border-accent focus:ring-2 focus:ring-accent/20"
      >
        <span className="text-base leading-none" aria-hidden>
          {flagEmoji(code)}
        </span>
        <span>{selected.dial}</span>
        <svg
          className={`h-4 w-4 text-muted transition-transform ${open ? "rotate-180" : ""}`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {open ? (
        <div className="absolute left-0 z-20 mt-2 w-72 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-border bg-white shadow-lg">
          <div className="border-b border-border p-2">
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search country"
              autoFocus
              className="w-full rounded-lg bg-surface-2 px-3 py-2 text-sm text-foreground placeholder:text-muted/50 outline-none"
            />
          </div>

          <ul role="listbox" className="max-h-64 overflow-y-auto p-1">
            {filtered.map((country) => (
              <li key={country.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={country.code === code}
                  onClick={() => {
                    setCode(country.code);
                    setOpen(false);
                    setQuery("");
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-surface-2 ${
                    country.code === code ? "bg-accent/5 text-foreground" : "text-foreground"
                  }`}
                >
                  <span className="text-base leading-none" aria-hidden>
                    {flagEmoji(country.code)}
                  </span>
                  <span className="flex-1 truncate">{country.name}</span>
                  <span className="text-muted">{country.dial}</span>
                </button>
              </li>
            ))}
            {filtered.length === 0 ? (
              <li className="px-3 py-6 text-center text-sm text-muted">
                No country found
              </li>
            ) : null}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
