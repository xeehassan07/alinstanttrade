/**
 * Site-wide configuration - single source of truth for identity, URLs and
 * metadata. This file is referenced by metadata, JSON-LD, sitemap and robots
 * so brand data stays consistent everywhere (important for SEO/AEO/GEO entity
 * coherence - search and answer engines trust consistent entity descriptions).
 *
 * ⚠️ BEFORE LAUNCH: replace `url` with your production domain.
 * Use the NEXT_PUBLIC_SITE_URL env var (set in .env / Vercel) or edit the
 * fallback below.
 */

export const site = {
  /** Canonical production origin. Set NEXT_PUBLIC_SITE_URL in production. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://warranturesolid.com",

  /** Brand name - keep the exact keyword "Solid Warranture" here. */
  name: "Solid Warranture",
  legalName: "Solid Warranture Ltd.",
  tagline: "AI trading platform",

  description:
    "Solid Warranture is an AI-powered automated trading platform that monitors live market data 24/7 across crypto, forex, equities and commodities - then either places trades for you or hands you the signals to trade manually. $250 minimum deposit, no subscription fee.",

  /** Primary keyword + related terms for metadata and semantic markup. */
  keywords: [
    "Solid Warranture",
    "AI trading platform",
    "automated trading",
    "automated trading platform",
    "automate trading",
    "algorithmic trading",
    "trading automation",
    "automated trading app",
    "automated trading signals",
    "automated market analysis",
    "smarter trading",
    "smart trading assistant",
    "crypto trading platform",
    "forex trading platform",
    "crypto trading",
    "forex trading",
    "stock trading",
    "multi-market trading",
    "trading platform",
    "online trading",
    "AI trading signals",
  ],

  language: "en",
  locale: "en_US",

  contact: {
    email: "support@warranturesolid.com",
    phone: "+44 20 0000 0000",
  },

  social: {
    twitter: "https://twitter.com/solidwarranture",
    linkedin: "https://linkedin.com/company/solid-warranture",
    facebook: "https://facebook.com/solidwarranture",
    telegram: "https://t.me/solidwarranture",
  },

  /** The year shown in the footer copyright. */
  foundingYear: 2023,
} as const;

export const siteUrl = site.url.replace(/\/$/, "");
