# Solid Warranture - Landing Page

A production-grade, SEO/AEO/GEO-optimized landing page for the **"Solid Warranture"**
keyword, built with **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4**.

The page is a single static-rendered landing page for an AI-assisted multi-market
trading platform, engineered to out-rank the four competitor domains on
**SEO** (search engines), **AEO** (answer engines) and **GEO** (generative engines).

---

## Why this beats the competitors

The competitor sites (solid-warranture.com / solidwarranture.com /
solid-warranture.net / solid-warranture.online) share the same weaknesses. This
build closes every one of them:

| Gap in competitors | What this build does |
|---|---|
| ❌ No structured data at all | ✅ Full JSON-LD: `Organization`, `WebSite` (with `SearchAction`), `WebPage`, `FAQPage` (10 Q&As), `HowTo` (4 steps), `Service`, `BreadcrumbList`, `ContactPoint` |
| ❌ Missing meta descriptions | ✅ Keyword-rich `title`, `description`, `keywords`, canonical, `robots` |
| ❌ No sitemap / robots.txt | ✅ Auto-generated `sitemap.xml` + `robots.txt` via route handlers |
| ❌ No Open Graph / social cards | ✅ Auto-generated 1200×630 `opengraph-image` + Twitter `summary_large_image` |
| ❌ No "What is" definition block | ✅ A concise, self-contained definition answer engines can quote directly |
| ❌ No (or thin) FAQ | ✅ 10 direct, answer-first FAQs with matching `FAQPage` schema |
| ❌ Buried risk warnings | ✅ Prominent risk disclosure (boosts E-E-A-T / YMYL trust) |
| ❌ Hidden fees / no pricing | ✅ Transparent pricing section + upfront fee messaging |
| ❌ Non-semantic markup | ✅ Semantic `header/nav/main/section/footer`, one exact-keyword `h1`, logical heading hierarchy |

### The three optimization layers

- **SEO** - correct metadata, canonical URL, `sitemap.xml`, `robots.txt`, semantic
  HTML, one focused `h1`, fast static rendering (server components, no client JS),
  accessible markup, internal anchor navigation.
- **AEO (answer engines)** - a dedicated **"What is Solid Warranture?"** definition
  (first sentence is a complete answer), a 10-question FAQ where every answer is
  concise and self-contained, and `FAQPage` + `HowTo` schema so engines can lift
  answers without parsing the whole page.
- **GEO (generative engines)** - consistent entity identity (brand name, tagline,
  description, `sameAs` socials are identical across metadata, JSON-LD, footer and
  body copy), factual claims with a clear risk disclaimer, and citable definitions
  so LLMs ground answers in this page.

---

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
```

---

## ⚠️ Replace before launch

Search engines penalize unsupported claims. The following are **placeholders** and
must be swapped for your real, verifiable data:

1. **Domain** - `lib/site.ts` → `site.url`. Set `NEXT_PUBLIC_SITE_URL` in your
   environment (e.g. `.env.local` or Vercel) to your production domain.
2. **Metrics** - `lib/content.ts` → `stats`, `pricing` minimums, and the
   `reviews` quotes. Replace with real numbers and genuine testimonials.
3. **Contact & socials** - `lib/site.ts` → `contact` and `social` URLs.
4. **Legal pages** - the footer links to `/privacy`, `/terms`, `/risk`, `/cookies`.
   Create these routes (add `app/privacy/page.tsx`, etc.) before launch, or point
   them to your real policy URLs.

> Note on reviews: aggregate-rating schema is deliberately **not** included.
> Google requires ratings to be genuine and verifiable - add `AggregateRating`
> only once you have real reviews from a supported source (Trustpilot, Google
> Reviews, etc.), or you risk a manual action.

---

## Project structure

```
app/
  layout.tsx            # metadata, fonts, site-wide JSON-LD (Organization + WebSite)
  page.tsx              # home page - assembles sections + page JSON-LD
  sitemap.ts            # /sitemap.xml
  robots.ts             # /robots.txt
  opengraph-image.tsx   # auto-generated social preview (1200×630)
  icon.svg              # favicon
  globals.css           # design tokens + theme
components/
  JsonLd.tsx            # all structured data (site-wide + page entities)
  Navbar / Hero / TrustBar / WhatIs / HowItWorks / Markets / Features /
  Security / Comparison / Pricing / Reviews / Faq / Cta / Footer
lib/
  site.ts               # brand identity, URLs, contact, socials
  content.ts            # ALL page copy - single source of truth
```

Every word on the page lives in `lib/content.ts`, and every identity value in
`lib/site.ts`, so copy and structured data can never drift out of sync.

---

## Deploy

```bash
# Vercel (recommended)
vercel
```

Or any Node host: `npm run build && npm run start`.
