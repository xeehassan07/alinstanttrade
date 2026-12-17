"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  countries,
  flagSrc,
  getPhonePlaceholder,
  preferredCodes,
} from "@/lib/countries";

// Gap between the trigger and the dropdown, and a conservative dropdown height
// (search bar + scrollable list) used for the flip-up calculation.
const GAP = 6;
const DROP_H = 340;

/** Only codes the picker can actually render may be applied. */
const knownCodes = new Set(countries.map(([code]) => code));

const normalise = (value: unknown) => String(value ?? "").trim().toUpperCase();

async function fromIpapi(): Promise<string> {
  const res = await fetch("https://ipapi.co/json/", {
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) return "";
  const data = await res.json();
  return normalise(data?.country_code || data?.country);
}

async function fromIpinfo(): Promise<string> {
  const res = await fetch("https://ipinfo.io/json", {
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) return "";
  const data = await res.json();
  return normalise(data?.country);
}

/**
 * PhoneNumberInput - ONE combined input field: [ 🇺🇸 +1 | number ]
 *
 * Country selector (flag + calling code) on the left with a vertical divider,
 * phone number input on the right. Clicking the selector opens a searchable
 * country list; selecting a country updates the flag, calling code and the
 * phone placeholder.
 *
 * The country list renders in a portal with position:fixed so it is never
 * clipped by an ancestor's overflow and always paints above later page
 * content. It opens upward when there is not enough room below the trigger.
 */
export default function PhoneNumberInput({
  country,
  onCountryChange,
  value,
  onValueChange,
  placeholder,
  id,
  name,
}: {
  country: string;
  onCountryChange: (code: string) => void;
  value: string;
  onValueChange: (value: string) => void;
  /** Fallback placeholder when the country has no specific one. */
  placeholder?: string;
  id: string;
  name: string;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [pos, setPos] = useState<{ top: number; left: number; width: number } | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const pickedRef = useRef(false);
  const sel = countries.find((c) => c[0] === country) ?? countries[0];

  // Silent IP-based pre-selection (ipapi.co -> ipinfo.io -> browser locale).
  // If the visitor has already chosen a country, a late response is ignored.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      for (const lookup of [fromIpapi, fromIpinfo]) {
        try {
          const code = await lookup();
          if (cancelled) return;
          if (code && !pickedRef.current && knownCodes.has(code)) {
            onCountryChange(code);
            return;
          }
        } catch {
          // Try the next provider.
        }
      }
      if (cancelled || pickedRef.current) return;
      const region = (navigator.language || "en-US").split("-")[1]?.toUpperCase();
      if (region && knownCodes.has(region)) onCountryChange(region);
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Close on outside click or Escape. The list lives in a portal on <body>,
  // so both the field and the portal content count as "inside".
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      const inside =
        (rootRef.current && rootRef.current.contains(e.target as Node)) ||
        (dropRef.current && dropRef.current.contains(e.target as Node));
      if (!inside) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Anchor the dropdown to the trigger with viewport coordinates. Runs on
  // open and re-anchors on scroll/resize so the list always stays attached
  // to the field and inside the viewport. (The toggle handler resets the
  // position so a reopen never flashes the list at its previous spot.)
  useEffect(() => {
    if (!open) return;
    const place = () => {
      const btn = btnRef.current;
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const width = Math.min(320, vw - 40);
      const spaceBelow = vh - r.bottom - GAP;
      // Flip upward when the list would overflow the bottom of the viewport.
      const up = spaceBelow < DROP_H && r.top > spaceBelow;
      const top = up
        ? Math.max(8, r.top - GAP - DROP_H)
        : Math.min(r.bottom + GAP, Math.max(8, vh - DROP_H - 8));
      const left = Math.min(Math.max(8, r.left), vw - width - 8);
      setPos((prev) =>
        prev && prev.top === top && prev.left === left && prev.width === width
          ? prev
          : { top, left, width },
      );
    };
    place();
    requestAnimationFrame(() => searchRef.current?.focus());
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return countries;
    return countries.filter(
      ([code, name, dial]) =>
        name.toLowerCase().includes(s) ||
        code.toLowerCase().includes(s) ||
        String(dial).includes(s.replace("+", "")),
    );
  }, [q]);

  // Preferred countries pinned on top (in declared order) - hidden while searching.
  const preferred = useMemo(
    () =>
      q.trim()
        ? []
        : preferredCodes
            .map((code) => countries.find((c) => c[0] === code))
            .filter(Boolean),
    [q],
  );

  const select = (c: (typeof countries)[number]) => {
    pickedRef.current = true;
    onCountryChange(c[0]);
    setOpen(false);
    setQ("");
  };

  const onSearchKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && filtered.length) select(filtered[0]);
  };

  const drop = open && pos && (
    <div
      ref={dropRef}
      className="country-picker-drop fixed z-[70] flex flex-col overflow-hidden rounded-xl border border-border bg-white shadow-[0_18px_40px_-12px_rgba(13,27,62,0.28)]"
      style={{
        top: pos.top,
        left: pos.left,
        width: pos.width,
        maxHeight: window.innerHeight - pos.top - 8,
      }}
    >
      <div className="flex items-center gap-2 border-b border-border px-3 py-2.5">
        <svg
          className="h-3.5 w-3.5 shrink-0 text-muted"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" />
        </svg>
        <input
          ref={searchRef}
          type="search"
          placeholder="Search"
          role="combobox"
          aria-expanded="true"
          aria-label="Search countries"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={onSearchKey}
          aria-controls="country-picker-list"
          className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted/50"
        />
      </div>

      <ul
        id="country-picker-list"
        role="listbox"
        aria-label="List of countries"
        className="max-h-64 overflow-y-auto p-1.5"
      >
        {preferred.map((c) => c && (
          <li
            key={c[0]}
            role="option"
            aria-selected={c[0] === country}
            onClick={() => select(c)}
            className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground transition-colors hover:bg-surface-2 ${
              c[0] === country ? "bg-accent/5" : ""
            }`}
          >
            <img className="rounded-[2px] object-contain" src={flagSrc(c[0])} alt="" width={20} height={15} />
            <span className="min-w-0 flex-1 truncate">{c[1]}</span>
            <span className="font-semibold text-muted">+{c[2]}</span>
          </li>
        ))}
        {preferred.length > 0 && (
          <li role="separator" aria-disabled="true" className="mx-2 my-1 h-px bg-border" />
        )}
        {filtered.map((c) => (
          <li
            key={c[0]}
            role="option"
            aria-selected={c[0] === country}
            onClick={() => select(c)}
            className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground transition-colors hover:bg-surface-2 ${
              c[0] === country ? "bg-accent/5" : ""
            }`}
          >
            <img className="rounded-[2px] object-contain" src={flagSrc(c[0])} alt="" width={20} height={15} />
            <span className="min-w-0 flex-1 truncate">{c[1]}</span>
            <span className="font-semibold text-muted">+{c[2]}</span>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="flex justify-center py-6 text-center text-sm text-muted">
            No results found
          </li>
        )}
      </ul>
    </div>
  );

  return (
    <div
      ref={rootRef}
      className="flex min-h-[50px] items-stretch rounded-xl border border-border bg-white transition focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20"
    >
      <button
        type="button"
        ref={btnRef}
        onClick={() => {
          setPos(null);
          // Always reopen with a fresh, unfiltered list.
          if (!open) setQ("");
          setOpen((o) => !o);
        }}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`Selected country ${sel[1]} (+${sel[2]})`}
        className="inline-flex shrink-0 items-center gap-1.5 border-r border-border bg-transparent pl-4 pr-3 outline-none transition-colors hover:bg-surface-2 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/30"
      >
        <img className="rounded-[2px] object-contain" src={flagSrc(sel[0])} alt="" width={20} height={15} />
        <span className="text-sm font-semibold text-foreground">+{sel[2]}</span>
        <svg
          className={`h-1.5 w-2.5 text-muted transition-transform ${open ? "rotate-180" : ""}`}
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          aria-hidden="true"
        >
          <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <input
        className="min-w-0 flex-1 bg-transparent px-4 py-3.5 text-[15px] text-foreground outline-none placeholder:text-muted/50"
        type="tel"
        id={id}
        name={name}
        value={value}
        placeholder={getPhonePlaceholder(country) ?? placeholder}
        autoComplete="tel"
        required
        onChange={(e) => onValueChange(e.target.value)}
      />

      {open ? createPortal(drop, document.body) : null}
    </div>
  );
}
