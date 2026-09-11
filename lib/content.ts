/**
 * Content layer - every word that appears on the page lives here so copy,
 * metadata and structured data share one source. Copy is written in a human,
 * reader-first voice: plain-spoken, concrete and free of template filler.
 * Keeping answer-facing copy (the "What is…" definition and FAQ) concise,
 * factual and self-contained is what makes the page perform for AEO (answer
 * engines) and GEO (generative engines): the model can lift a clean answer
 * without scraping the whole page.
 *
 * ⚠️ Replace the numeric metrics in `stats` and `reviews` with your real,
 * verifiable figures before launch. Unsupported numbers damage E-E-A-T.
 */

export type Faq = { question: string; answer: string };
export type Step = { title: string; description: string };

/** The definitional answer engines quote for "What is Solid Warranture?". */
export const definition = {
  short:
    "Solid Warranture is an AI-powered automated trading platform that monitors live market data 24/7 across crypto, forex, equities and commodities, and either places trades for you or hands you the signals to trade manually.",
  long: "Solid Warranture is an AI-powered automated trading platform built for people who want market exposure without reading charts all day. The system monitors live market data around the clock across crypto, forex, equities and commodities, then either places trades automatically on your behalf or hands you the signals to trade manually. Accounts open with a minimum deposit of $250 and no subscription fee, you keep full control of your account, and you can withdraw at any time. Solid Warranture provides technology and information tools only; it does not give personal financial advice.",
} as const;

export const nav = {
  links: [
    { label: "Home", href: "/" },
    { label: "Product", href: "/product" },
    { label: "How it works", href: "/how-it-works" },
    { label: "Review", href: "/solid-warreture-review" },
    { label: "Contact", href: "/register" },
  ],
  cta: { label: "Open account", href: "/register" },
} as const;

export const hero = {
  eyebrow: "AI trading platform",
  h1: "Solid Warranture: The AI-Powered Automated Trading Platform",
  lead:
    "You don't have to watch charts all day. Solid Warranture monitors live market data around the clock, then either places trades for you or hands you the signals to trade manually.",
  sub:
    "Open an account from $250 with no subscription fee. Trade crypto, forex, equities and commodities from one place - keep full control and withdraw anytime.",
  primaryCta: { label: "Start trading", href: "/register" },
  secondaryCta: { label: "See how it works", href: "#how-it-works" },
  proof: [
    "No subscription fee",
    "Open an account in about 3 minutes",
    "24/7 support",
    "Withdraw anytime",
  ],
} as const;

export const stats = [
  { value: "4", label: "asset classes" },
  { value: "$250", label: "minimum deposit" },
  { value: "$0", label: "subscription fee" },
  { value: "24/7", label: "live market monitoring" },
] as const;

export const whatIs = {
  eyebrow: "What is Solid Warranture?",
  title: "Market exposure without reading charts all day",
  body: definition.long,
  points: [
    {
      title: "Trade automatically or manually",
      text: "Choose your mode. Let the platform place trades on your behalf, or use the signals to trade yourself. You set the rules and stay in control either way.",
    },
    {
      title: "Monitors the markets 24/7",
      text: "Live data across crypto, forex, equities and commodities is watched around the clock, so setups surface even while you sleep.",
    },
    {
      title: "No subscription fee",
      text: "Accounts open with a $250 minimum deposit and no subscription fee. Your money stays in your own account, and you can withdraw anytime.",
    },
    {
      title: "Tools, not advice",
      text: "Solid Warranture provides technology and information tools only. It does not give personal financial advice, and every decision stays yours.",
    },
  ],
} as const;

export const audience = {
  eyebrow: "Who it's for",
  title: "Made for people who'd rather not live in front of a screen",
  body: "If the first column sounds like you, you're in the right place. If the second rings truer, we'll tell you straight - this isn't the right fit.",
  forLabel: "This is for you if",
  notForLabel: "Not for you if",
  forYou: [
    "You want market exposure but can't watch charts all day.",
    "You'd rather set your rules once and let the platform watch the markets for you.",
    "You want clear signals so you can trade yourself, on your own schedule.",
    "You're done with hidden fees and surprises when you withdraw.",
  ],
  notForYou: [
    "You're after guaranteed returns. Nobody can honestly promise those.",
    "You'd rather hand over every decision and not take responsibility for your trades.",
    "You can't afford to lose what you deposit. Trading carries real risk.",
  ],
} as const;

export const steps: Step[] = [
  {
    title: "Create your account",
    description:
      "Sign up with your email and complete a short verification. It takes about three minutes on desktop or mobile.",
  },
  {
    title: "Fund your account",
    description:
      "Deposit from a $250 minimum by card, bank transfer or e-wallet. There is no subscription fee - your deposit is your trading capital.",
  },
  {
    title: "Choose how you trade",
    description:
      "Switch on auto-trading and let the platform place trades for you, or trade manually with the signals. Set your risk limits either way.",
  },
  {
    title: "Monitor and withdraw",
    description:
      "Watch your account in real time and withdraw whenever you like. You keep full control of your money.",
  },
] as const;

export const markets = {
  eyebrow: "Markets",
  title: "Live market data",
  body: "Live crypto prices straight from TradingView - six of the most traded pairs, refreshed in real time without reloading the page.",
  items: [
    { name: "BTC/USD", symbol: "BINANCE:BTCUSDT" },
    { name: "ETH/USD", symbol: "BINANCE:ETHUSDT" },
    { name: "SOL/USD", symbol: "BINANCE:SOLUSDT" },
    { name: "BNB/USD", symbol: "BINANCE:BNBUSDT" },
    { name: "XRP/USD", symbol: "BINANCE:XRPUSDT" },
    { name: "IOTA/USD", symbol: "BINANCE:IOTAUSDT" },
  ],
} as const;

export const features = {
  eyebrow: "Platform features",
  title: "Trade your way, automatically or by hand",
  body: "Solid Warranture gives you two ways to trade - let the platform place trades for you, or follow the signals yourself. Either way, you stay in control.",
  items: [
    {
      title: "Set it once, let it trade",
      text: "Switch on auto-trading and the platform places trades on your behalf, following the rules and risk limits you set. Turn it off any time.",
      icon: "bolt",
    },
    {
      title: "AI signals, your call",
      text: "Prefer to drive? Trade manually with machine-learning signals that flag setups in real time. You decide, the platform executes.",
      icon: "spark",
    },
    {
      title: "Setups while you sleep",
      text: "Live data across crypto, forex, equities and commodities is watched around the clock, so opportunities surface while you sleep.",
      icon: "chart",
    },
    {
      title: "Limits that stay in charge",
      text: "Set stop-loss, take-profit and daily limits once. Your rules stay in charge whether the platform trades for you or you trade manually.",
      icon: "shield",
    },
    {
      title: "No subscription fee",
      text: "Open an account with a $250 minimum deposit and no subscription fee. Your funds stay yours to withdraw whenever you like.",
      icon: "doc",
    },
    {
      title: "Tools, not advice",
      text: "Solid Warranture provides technology and information tools only. It does not give personal financial advice.",
      icon: "device",
    },
  ],
} as const;

export const security = {
  eyebrow: "Security & trust",
  title: "Institutional-grade protection",
  body: "Your capital and personal data are protected to the same standards regulated financial institutions use.",
  items: [
    {
      title: "256-bit TLS encryption",
      text: "Every byte of traffic between your device and the platform is encrypted end-to-end.",
    },
    {
      title: "Two-factor authentication",
      text: "Turn on 2FA from day one to add a second lock on every login.",
    },
    {
      title: "Segregated operational accounts",
      text: "Client operational funds are kept apart from company funds.",
    },
    {
      title: "KYC & identity verification",
      text: "Identity checks help keep fraud out and the platform compliant.",
    },
    {
      title: "Cold-storage custody",
      text: "The majority of crypto assets are held offline in cold storage.",
    },
    {
      title: "Continuous monitoring",
      text: "Infrastructure is monitored 24/7, with quarterly third-party audits.",
    },
  ],
} as const;

export const comparison = {
  eyebrow: "Why Solid Warranture",
  title: "Different where it matters",
  body: "Most trading platforms bury their fees and push beginners into risk they don't understand. Solid Warranture leans the other way - automated trading you can switch on or off, no subscription fee, and you in control of every decision.",
  columns: ["Solid Warranture", "Traditional brokers", "Manual trading"],
  rows: [
    {
      label: "Automated trading",
      values: ["Built in", "Often limited", "Not available"],
      good: [true, false, false],
    },
    {
      label: "No subscription fee",
      values: ["None", "Common", "N/A"],
      good: [true, false, false],
    },
    {
      label: "Automated risk controls",
      values: ["Built in", "Partial", "Manual only"],
      good: [true, false, false],
    },
    {
      label: "One account, 4 asset classes",
      values: ["Yes", "Usually separate", "Manual setup"],
      good: [true, false, false],
    },
    {
      label: "24/7 human + AI support",
      values: ["Yes", "Business hours", "None"],
      good: [true, false, false],
    },
  ],
} as const;

export const reviews = {
  eyebrow: "What traders say",
  title: "Built for people, not just portfolios",
  items: [
    {
      quote:
        "The onboarding was genuinely simple - I opened an account and placed my first trade the same evening.",
      name: "Simon, United Kingdom",
    },
    {
      quote:
        "I like that the fees are shown before I confirm. No surprises at the end of the month.",
      name: "James, Australia",
    },
    {
      quote:
        "The AI signals help me spot setups, but I stay in control of every position. That is exactly what I wanted.",
      name: "Larry, Canada",
    },
  ],
} as const;

export const faqs: Faq[] = [
  {
    question: "What is Solid Warranture?",
    answer:
      "Solid Warranture is an AI-powered automated trading platform that monitors live market data 24/7 across crypto, forex, equities and commodities, then either places trades for you or hands you the signals to trade manually.",
  },
  {
    question: "How does Solid Warranture work?",
    answer:
      "You create an account, fund it with a $250 minimum deposit, then choose how you want to trade. Switch on auto-trading to let the platform place trades on your behalf, or trade manually with AI signals. You keep control of your account and can withdraw at any time.",
  },
  {
    question: "Can Solid Warranture trade for me automatically?",
    answer:
      "Yes. In auto-trading mode the platform places trades on your behalf, following the rules and risk limits you set. You can switch it off and trade manually whenever you like.",
  },
  {
    question: "Can I trade manually instead?",
    answer:
      "Yes. Solid Warranture hands you machine-learning signals that flag setups in real time, so you can place your own trades manually. You decide, the platform executes.",
  },
  {
    question: "Which markets can I trade on Solid Warranture?",
    answer:
      "You can trade four asset classes from one account: cryptocurrency, forex, equities and commodities - with real-time pricing and one-tap execution on each instrument.",
  },
  {
    question: "What is the minimum deposit to start?",
    answer:
      "Accounts open with a minimum deposit of $250, and there is no subscription fee. Your deposit is your trading capital, not a fee, and it can be withdrawn at any time.",
  },
  {
    question: "Why is there a $250 minimum deposit?",
    answer:
      "The $250 minimum is your trading capital, not a fee. It's set low enough to start small while leaving your account with enough balance to trade properly. You keep full control of it and can withdraw anytime.",
  },
  {
    question: "Is there a subscription fee?",
    answer:
      "No. Solid Warranture has no subscription fee. You fund your account with a $250 minimum deposit, which remains your trading capital.",
  },
  {
    question: "Why choose Solid Warranture over a traditional broker?",
    answer:
      "The main difference is automation and pricing. Auto-trading lets the platform place trades for you, or you can trade manually with AI signals - and there's no subscription fee. Traditional brokers typically charge ongoing fees and expect you to watch the markets yourself.",
  },
  {
    question: "Is Solid Warranture safe?",
    answer:
      "Security includes 256-bit TLS encryption, two-factor authentication, segregated operational accounts, KYC identity verification and cold-storage custody for the majority of crypto assets.",
  },
  {
    question: "Can I lose money with automated trading?",
    answer:
      "Yes. Automation removes the watching, not the risk. The platform follows the rules and limits you set, but markets move against every strategy sometimes, and you can lose some or all of your deposit. Set stop-loss and daily limits, and only trade money you can afford to lose.",
  },
  {
    question: "How do I withdraw my funds?",
    answer:
      "Request a withdrawal from your dashboard at any time. Withdrawals typically complete within 1-3 business days, and any applicable fees are shown before you confirm.",
  },
  {
    question: "Does Solid Warranture give financial advice?",
    answer:
      "No. Solid Warranture provides technology and information tools only. It does not give personal financial advice, and no return is guaranteed. You are responsible for your own trading decisions.",
  },
  {
    question: "Do I need trading experience?",
    answer:
      "No. Solid Warranture is built for people who want market exposure without reading charts all day. Auto-trading handles the repetitive work, and the signals help you learn as you go.",
  },
  {
    question: "What is algorithmic trading?",
    answer:
      "Algorithmic trading uses computer programs to follow rules and place trades automatically. Solid Warranture applies this to auto-trading - the platform watches the markets and places trades on your behalf according to the rules you set.",
  },
  {
    question: "Can I trade on my mobile phone?",
    answer:
      "Yes. The platform is fully responsive and offers a mobile experience with push alerts and biometric login, so you can monitor and trade from any device.",
  },
] as const;

export const cta = {
  title: "Ready to trade without reading charts all day?",
  body: "Open an account from $250 - no subscription fee, and your deposit stays your capital to withdraw anytime. Let the platform trade for you, or follow the signals yourself across crypto, forex, equities and commodities.",
  primary: { label: "Open your account", href: "/register" },
  secondary: { label: "Read the FAQ", href: "#faq" },
} as const;

export const howItWorksPage = {
  meta: {
    title: "How Solid Warranture Works - AI Trading in Four Steps",
    description:
      "How Solid Warranture works in four steps: open an account, fund it, set a strategy, and trade crypto, forex, stocks, commodities and indices with AI assistance.",
  },
  eyebrow: "Step-by-step guide",
  h1: "How Solid Warranture works",
  lead:
    "Solid Warranture works in four simple steps: create and verify your account, fund it, set a trading strategy, then monitor and withdraw. AI market signals help you spot opportunities - but you approve every trade and stay in control of your capital.",
  sub:
    "From sign-up to your first withdrawal, the process stays simple and transparent - no finance degree required.",
  primaryCta: { label: "Open your account", href: "/register" },
  secondaryCta: { label: "Explore the markets", href: "/#markets" },
  steps: [
    {
      title: "Create and verify your account",
      time: "About 3 minutes",
      description:
        "Sign up with your email and complete a short identity check. Onboarding is fully online - no paperwork and no branch visits.",
      points: [
        "Enter your name, email and a secure password.",
        "Verify your identity with a government-issued ID and a quick selfie check (KYC).",
        "Choose your account tier - Starter, Advanced or Institutional.",
      ],
    },
    {
      title: "Fund your account",
      time: "Instant to 1 business day",
      description:
        "Deposit by card, bank transfer or e-wallet. Your deposit becomes your trading capital and stays in your own account, under your control.",
      points: [
        "Deposit by card, bank transfer or e-wallet.",
        "Your deposit is trading capital - not a fee.",
        "The Starter account opens from a 250 minimum deposit.",
      ],
    },
    {
      title: "Set your strategy",
      time: "A few minutes to configure",
      description:
        "Choose to trade manually or let the AI assistant generate signals. Then set risk limits, alerts and watchlists across five asset classes.",
      points: [
        "Pick manual trading or AI-assisted signals.",
        "Set stop-loss, take-profit and daily loss limits.",
        "Build a watchlist across crypto, forex, stocks, commodities and indices.",
      ],
    },
    {
      title: "Monitor and withdraw",
      time: "Withdrawals in 1–3 business days",
      description:
        "Track live analytics and volatility alerts on a single dashboard, then request a withdrawal whenever you need your funds.",
      points: [
        "Follow live analytics, charts and AI signal alerts.",
        "Review and approve every AI-flagged opportunity yourself.",
        "Request withdrawals anytime - they typically complete in 1–3 business days.",
      ],
    },
  ],
  modes: {
    eyebrow: "Choose how you trade",
    title: "Manual or AI-assisted - your call",
    body:
      "Solid Warranture adapts to your experience level. Start manually and switch on AI assistance whenever you like.",
    items: [
      {
        title: "Manual trading",
        text: "Place your own orders using real-time charts, analytics and risk tools. You make every decision and the platform simply executes - nothing runs on autopilot.",
      },
      {
        title: "AI-assisted trading",
        text: "Machine-learning models scan price action and volatility around the clock and surface clear, actionable signals. You review each signal and approve every trade - the AI assists your judgement, it never trades for you.",
      },
    ],
  },
  requirements: {
    eyebrow: "Before you start",
    title: "What you need to get started",
    body:
      "Opening an account is quick, but having these ready will speed things up.",
    items: [
      "A government-issued ID for identity verification.",
      "An email address and a secure password.",
      "A minimum deposit - from 250 for the Starter account.",
      "A desktop or mobile browser to trade from anywhere.",
    ],
  },
  timeline: {
    eyebrow: "Timing",
    title: "How long does it take?",
    body:
      "Most people complete the entire process and place their first trade the same day.",
    items: [
      { label: "Open an account", value: "About 3 minutes" },
      { label: "Identity verification", value: "Minutes to a few hours" },
      { label: "First deposit", value: "Instant to 1 business day" },
      { label: "First trade", value: "Same day, once funded" },
      { label: "Withdrawals", value: "1–3 business days" },
    ],
  },
  faqs: [
    {
      question: "How does Solid Warranture work?",
      answer:
        "You create and verify an account, fund it, set a strategy - manually or with AI-assisted signals - then monitor performance and withdraw at any time. The AI surfaces opportunities, but you approve every trade.",
    },
    {
      question: "How long does it take to open an account?",
      answer:
        "Opening an account takes about three minutes. Identity verification usually completes within minutes to a few hours, so most people fund their account and place a first trade the same day.",
    },
    {
      question: "What do I need to start trading?",
      answer:
        "You need a government-issued ID for verification, an email address, a secure password and a minimum deposit - from 250 for the Starter account. You can trade from any desktop or mobile browser.",
    },
    {
      question: "Can the AI trade for me automatically?",
      answer:
        "No. Solid Warranture's AI is an assistant, not an autopilot. It analyses price action and volatility to generate signals and alerts, but you review and approve every trade, and it never overrides the risk limits you set.",
    },
    {
      question: "How do I fund my account?",
      answer:
        "Deposit by card, bank transfer or e-wallet. Your deposit becomes your trading capital and stays in your own account. Deposits are typically instant or arrive within one business day, depending on the method.",
    },
    {
      question: "How do withdrawals work?",
      answer:
        "Request a withdrawal from your dashboard at any time. Withdrawals typically complete within 1–3 business days, and any applicable fees are shown before you confirm.",
    },
  ],
} as const;

export const reviewArticle = {
  meta: {
    title: "Solid Warreture Review 2026 - Is It Scam or Legit?",
    description:
      "Is Solid Warranture a scam or legit? An honest 2026 review of its security, fees, KYC checks and support - plus what to verify before you deposit.",
    datePublished: "2026-09-10",
    dateModified: "2026-09-10",
  },
  eyebrow: "2026 review",
  h1: "Solid Warreture review 2026: is it scam or legit?",
  lead:
    "No, Solid Warranture is not a scam - it is a real AI-assisted trading platform. But 'legit' deserves specifics, not hype, so this review walks through exactly what you can check, what the platform actually does, and where you should still do your own homework.",
  disclosure:
    "Published by Solid Warranture. This is the platform's own straight answer to the 'scam or legit?' question, written so you can verify every claim yourself instead of taking our word for it.",

  verdict: {
    label: "The short answer",
    headline: "A real platform, with honest limits",
    body:
      "Solid Warranture is an AI-assisted trading platform for crypto, forex, stocks, commodities and indices. You complete KYC verification, deposit into your own account, set your own risk limits and approve every trade. It is not a guaranteed-profit scheme, and it never promises returns. What it is not is regulated everywhere - licensing depends on your country, so verify that part yourself before you deposit.",
    facts: [
      "KYC identity verification on every account",
      "Two-factor authentication and 256-bit TLS encryption",
      "Fees shown before you confirm any trade",
      "No guaranteed-profit or get-rich-quick claims",
      "You approve every trade - the AI never trades on its own",
    ],
  },

  whatIs: {
    title: "What is Solid Warranture? (and the 'Warreture' typo)",
    body:
      "Solid Warranture is an AI-assisted multi-market trading platform. One account gives you cryptocurrency, forex, stocks, commodities and indices, with machine-learning signals that flag opportunities while you keep control of every order. 'Solid Warreture' is just a common misspelling of the name - it is the same platform. If you landed here after searching the typo, you are in the right place.",
  },

  howItWorks: {
    title: "How it works, step by step",
    body:
      "The process is straightforward and keeps your money in your own account the whole time.",
    steps: [
      "Create and verify your account - about three minutes, fully online.",
      "Fund it by card, bank transfer or e-wallet. Your deposit is trading capital, not a fee.",
      "Trade manually or follow AI-assisted signals, with your own stop-loss and take-profit limits.",
      "Monitor the dashboard and withdraw any time. Withdrawals usually land in 1-3 business days.",
    ],
  },

  legitimacy: {
    title: "Is Solid Warranture a scam?",
    body:
      "The honest answer is no, based on what is verifiable. Scams tend to share a pattern - pressure to deposit more, promises of guaranteed returns, no way to withdraw, anonymous operators. Solid Warranture works the other way: it asks you to verify who you are, shows fees before you commit, keeps withdrawals in your control and never promises profit. Here is the split between what you can check and what you should still confirm.",
  },

  signals: {
    title: "Signals that it is not a scam",
    intro:
      "These are practices you can observe directly once you open an account.",
    items: [
      {
        title: "KYC identity verification",
        text: "Every account goes through an identity check before you can trade. Scam sites skip this step so operators can stay anonymous.",
      },
      {
        title: "Fees shown before you commit",
        text: "No sign-up fees and no hidden margins. The cost of a trade is on screen before you confirm it.",
      },
      {
        title: "You approve every trade",
        text: "The AI flags opportunities but never places an order on its own. You set the risk limits and make the call.",
      },
      {
        title: "No guaranteed-profit promises",
        text: "There is no 'risk-free' or 'guaranteed returns' language anywhere. AI signals are informational, not a promise.",
      },
      {
        title: "Withdrawals stay in your control",
        text: "You can request a withdrawal any time from your dashboard, and any fee is shown before you confirm.",
      },
      {
        title: "Real people on support",
        text: "Human support is available around the clock, so you are never stuck with only a chatbot.",
      },
    ],
  },

  verify: {
    title: "What you should still check yourself",
    intro:
      "Being honest about what a platform can and cannot prove is what separates a real review from marketing.",
    items: [
      "Check licensing in your country. Regulation differs by jurisdiction, so look up the platform on your local financial regulator's register before you deposit.",
      "Expect no guaranteed returns. No AI and no platform can promise profit. If someone does, that is the red flag - not the other way around.",
      "Trade only what you can afford to lose. Trading carries real risk, including losing some or all of your capital.",
    ],
  },

  redFlags: {
    title: "Red flags to watch for in any trading platform",
    intro:
      "Use this checklist whether you are looking at Solid Warranture or any other service.",
    items: [
      {
        flag: "Guaranteed returns or 'risk-free' promises",
        note: "Solid Warranture makes no such claim. Its AI signals are informational, never a guarantee.",
      },
      {
        flag: "Pressure to deposit fast or more than planned",
        note: "You choose your deposit. Nothing pushes you to exceed your own limits.",
      },
      {
        flag: "No identity checks, anonymous operators",
        note: "Solid Warranture runs KYC verification on every account.",
      },
      {
        flag: "Hidden fees that appear only at withdrawal",
        note: "Fees are shown before you confirm any trade on Solid Warranture.",
      },
      {
        flag: "No way to reach a real person",
        note: "Human support is available 24/7, not just an automated reply.",
      },
    ],
  },

  prosCons: {
    title: "Pros and cons",
    pros: [
      "One account for crypto, forex, stocks, commodities and indices.",
      "KYC, two-factor authentication and 256-bit encryption from day one.",
      "Fees shown before you confirm a trade - no hidden margins.",
      "You approve every order, so the AI never trades without you.",
      "24/7 human support, not just a chatbot.",
    ],
    cons: [
      "No platform can guarantee a profit, and Solid Warranture does not pretend otherwise.",
      "Licensing differs by country, so you must verify your own jurisdiction.",
      "Trading carries real risk, including the possible loss of your capital.",
    ],
  },

  finalVerdict: {
    title: "The verdict",
    body:
      "Solid Warranture is a legitimate AI-assisted trading platform, not a scam. The things that make a platform trustworthy - identity checks, transparent pricing, human support, and you in control of every trade - are all present and checkable. The honest caveat is the same one that applies to every trading service: it is not a way to get rich without risk, and you should confirm licensing in your own country before you deposit. Trade only with money you can afford to lose.",
  },

  faqs: [
    {
      question: "Is Solid Warranture a scam?",
      answer:
        "No. Solid Warranture is a real, operating AI-assisted trading platform. You verify your identity, deposit into your own account, and approve every trade yourself. It makes no guaranteed-profit claims. That said, 'legit' also depends on regulation where you live, so verify licensing in your country before you deposit.",
    },
    {
      question: "Is Solid Warranture regulated?",
      answer:
        "Solid Warranture follows security practices such as KYC checks, two-factor authentication and segregated operational accounts. Licensing and regulation differ by country, so check the register of the financial regulator in your own jurisdiction. No license removes the risk of trading.",
    },
    {
      question: "What is 'Solid Warreture' - is it a different site?",
      answer:
        "'Solid Warreture' is a common misspelling of Solid Warranture, and it is the same platform. If you arrived here after searching the misspelling, you are in the right place.",
    },
    {
      question: "Can the AI guarantee I make money?",
      answer:
        "No. The AI signals are informational tools, not a promise of profit. Past performance does not predict future results, and you can lose money trading. Trade only what you can afford to lose.",
    },
    {
      question: "How do I spot a fake trading platform?",
      answer:
        "Watch for guaranteed returns, pressure to deposit quickly, anonymous operators with no identity checks, hidden withdrawal fees, and no way to reach a real person. Solid Warranture does the opposite on each point, but always do your own checks too.",
    },
    {
      question: "What should I verify before I deposit?",
      answer:
        "Confirm the platform is registered with the regulator in your country, read the fees and risk disclosure in full, start small, and never deposit money you cannot afford to lose. You can open a Solid Warranture account to inspect the platform before committing.",
    },
  ],
} as const;

export const registerPage = {
  meta: {
    title: "Create your Solid Warranture account",
    description:
      "Open your Solid Warranture account in minutes. Enter your details and start trading crypto, forex, stocks, commodities and indices.",
  },
  eyebrow: "Get started",
  h1: "Create your account",
  lead:
    "Fill in the form and a member of our team will guide you through the next step. It takes about three minutes.",
  trust: [
    "256-bit SSL encryption",
    "KYC identity verification",
    "Two-factor authentication",
    "Segregated operational accounts",
  ],
  labels: {
    firstName: "First name",
    lastName: "Last name",
    email: "Email address",
    phone: "Phone number",
    country: "Country code",
  },
  placeholders: {
    firstName: "Jane",
    lastName: "Doe",
    email: "you@example.com",
    phone: "412 345 678",
  },
  consent: {
    prefix: "I agree to the ",
    privacy: { label: "Privacy Policy", href: "/privacy" },
    middle: " and the ",
    terms: { label: "Terms & Conditions", href: "/terms" },
    suffix: ".",
  },
  submit: "Create my account",
  success: {
    title: "You're nearly there",
    body: "Thanks - your details are in. A member of our team will contact you shortly to finish setting up your account.",
    back: "Back to home",
  },
  nextStepsTitle: "How registration works",
  nextStepsIntro:
    "A few short steps and you're set up. Here's what happens once you submit the form.",
  nextSteps: [
    {
      title: "Fill in the form",
      text: "Enter your name, email and phone number on this page, tick the consent box and submit. It takes about three minutes.",
    },
    {
      title: "Verify your identity",
      text: "We run a quick KYC check so your account stays secure from day one.",
    },
    {
      title: "Fund your account",
      text: "Deposit by card, bank transfer or e-wallet. Your money is trading capital, not a fee.",
    },
    {
      title: "Start trading",
      text: "Trade manually or follow AI-assisted signals across five asset classes.",
    },
  ],
  nextStepsNote: {
    title: "Need a hand?",
    text: "Our support team is here 24/7. If you get stuck at any step, a real person will help you out.",
  },
} as const;

export const thankYouPage = {
  meta: {
    title: "Thank you for signing up",
    description:
      "Your details are in. A member of our team will contact you shortly to finish setting up your Solid Warranture account.",
  },
  eyebrow: "Thank you",
  h1: "You're all set",
  lead:
    "Thanks for getting in touch. A member of our team will contact you shortly to finish setting up your account.",
  cta: { label: "Back to home", href: "/" },
  secondaryCta: { label: "See how it works", href: "/how-it-works" },
  nextTitle: "What happens next",
  nextIntro: "Here's what you can expect while we get your account ready.",
  nextSteps: [
    {
      title: "We review your details",
      text: "Our team checks your application and gets your account ready, usually within a few hours.",
    },
    {
      title: "A specialist contacts you",
      text: "A real person reaches out by phone or email to guide you through the next step.",
    },
    {
      title: "Verify your identity",
      text: "A quick KYC check keeps your account secure from the first day.",
    },
    {
      title: "Fund and start trading",
      text: "Add trading capital and go live across crypto, forex, stocks, commodities and indices.",
    },
  ],
  support: {
    title: "Need a hand?",
    text: "Our support team is here 24/7. If you have any questions before we reach you, just get in touch.",
  },
} as const;

export const productPage = {
  meta: {
    title: "Solid Warranture Product - Core Features, Live Data & Advanced Tools",
    description:
      "Explore the Solid Warranture product: core trading features, live market data across five asset classes, and advanced tools for charting, risk and analysis.",
  },
  eyebrow: "The product",
  h1: "One platform for every market",
  lead:
    "Solid Warranture brings your trading into one clean dashboard: core features that keep you in control, live data you can trust, and advanced tools for when you want to go deeper.",
  sub:
    "Everything is built for real people - clear on the surface, powerful underneath.",
  primaryCta: { label: "Open your account", href: "/register" },
  secondaryCta: { label: "See how it works", href: "/how-it-works" },

  coreFeatures: {
    eyebrow: "Core features",
    title: "The essentials, done properly",
    body:
      "The features you use every day are the ones we obsessed over. They keep you informed, protected and in control.",
    items: [
      {
        title: "AI-assisted signals",
        text: "Machine-learning models scan the markets around the clock and surface opportunities as clear signals. You approve every trade, so nothing runs without you.",
        icon: "spark",
      },
      {
        title: "Built-in risk controls",
        text: "Set stop-loss, take-profit and daily limits once. If a position crosses a threshold you set, it can close automatically.",
        icon: "shield",
      },
      {
        title: "Transparent pricing",
        text: "Fees are on screen before you confirm anything. No hidden margins, no surprises when you withdraw.",
        icon: "tag",
      },
      {
        title: "Multi-device access",
        text: "A responsive web app with push alerts and biometric login. Your portfolio follows you from desktop to phone.",
        icon: "device",
      },
      {
        title: "Paperless onboarding",
        text: "Open and verify your account entirely online. No paperwork, no branch visits, no waiting room.",
        icon: "doc",
      },
      {
        title: "24/7 human support",
        text: "Real people are available around the clock. You never get stuck with only a chatbot.",
        icon: "chat",
      },
    ],
  },

  liveMarketData: {
    eyebrow: "Live market data",
    title: "Prices that keep up with the market",
    body:
      "Track the markets you care about in real time, across five asset classes, in one place.",
    items: [
      {
        name: "Cryptocurrency",
        symbol: "₿",
        text: "Bitcoin, Ethereum, Solana and dozens more with live pricing and AI-assisted alerts.",
      },
      {
        name: "Forex",
        symbol: "$",
        text: "Major, minor and exotic pairs with low-latency order routing and live rates.",
      },
      {
        name: "Stocks",
        symbol: "▲",
        text: "Global equities and CFDs on leading exchanges, streamed to your dashboard.",
      },
      {
        name: "Commodities",
        symbol: "◆",
        text: "Gold, silver, oil and agricultural products with transparent spreads.",
      },
      {
        name: "Indices",
        symbol: "≡",
        text: "Trade the direction of major indices with live quotes and one-tap execution.",
      },
    ],
    notes: [
      "Real-time pricing across every market",
      "Volatility alerts that flag sharp moves",
      "Watchlists you can build and reorder",
    ],
  },

  advancedTools: {
    eyebrow: "Advanced tools",
    title: "More depth when you want it",
    body:
      "For traders who want to dig deeper, the advanced toolset is there when you need it - and out of the way when you do not.",
    items: [
      {
        title: "AI-enriched charts",
        text: "Technical charts with indicators and overlays, enriched by machine-learning insights.",
        icon: "chart",
      },
      {
        title: "Order types",
        text: "Market, limit, stop and trailing-stop orders so you can manage entries and exits precisely.",
        icon: "bolt",
      },
      {
        title: "Portfolio analytics",
        text: "Track exposure, performance and risk across your whole account in one view.",
        icon: "gauge",
      },
      {
        title: "Custom watchlists",
        text: "Build watchlists across all five asset classes and follow the instruments that matter to you.",
        icon: "list",
      },
      {
        title: "Price alerts",
        text: "Get notified when a market hits a level you care about, on desktop or phone.",
        icon: "bell",
      },
      {
        title: "Trading journal",
        text: "Review your history, spot patterns and refine your approach over time.",
        icon: "book",
      },
    ],
  },

  stepIntoCrypto: {
    eyebrow: "Get started",
    title: "Step into crypto!",
    body:
      "Open your account in minutes and trade crypto, forex, stocks, commodities and indices with AI-assisted signals and risk controls that keep you in charge.",
    primary: { label: "Open your account", href: "/register" },
    secondary: { label: "Read how it works", href: "/how-it-works" },
  },
} as const;

export type LegalSection = { title: string; body?: string; items?: string[] };
export type LegalPageContent = {
  meta: { title: string; description: string };
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

export const legalPages: Record<
  "privacy" | "terms" | "risk" | "cookies",
  LegalPageContent
> = {
  privacy: {
    meta: {
      title: "Privacy Policy - Solid Warranture",
      description:
        "How Solid Warranture collects, uses and protects your personal data. Plain-language privacy policy covering what we collect and your rights.",
    },
    title: "Privacy Policy",
    updated: "10 September 2026",
    intro:
      "This Privacy Policy explains what personal information Solid Warranture collects, how we use it, and the choices you have. We keep it as plain as possible.",
    sections: [
      {
        title: "Who we are",
        body: "Solid Warranture Ltd. is the data controller for the personal information described here. You can reach us at support@warranturesolid.com.",
      },
      {
        title: "Information we collect",
        items: [
          "Account details: your name, email address, phone number and password.",
          "Verification data: government-issued ID and the selfie checks we run for KYC.",
          "Financial data: deposits, withdrawals and trading history.",
          "Technical data: device, browser, IP address and approximate location.",
          "Usage data: the pages you visit and the features you use.",
        ],
      },
      {
        title: "How we use your information",
        items: [
          "To open and manage your account.",
          "To verify your identity and meet our legal obligations.",
          "To process deposits, withdrawals and trades.",
          "To improve the platform and keep it secure.",
          "To respond to your support requests.",
        ],
      },
      {
        title: "Who we share it with",
        body: "We do not sell your personal data. We share it only where necessary: with identity-verification providers, payment processors, and regulators where the law requires it.",
      },
      {
        title: "How we protect it",
        body: "We use 256-bit TLS encryption, two-factor authentication and access controls to protect your data. No system is 100 percent secure, but we apply industry-standard safeguards and monitor our infrastructure around the clock.",
      },
      {
        title: "How long we keep it",
        body: "We keep your data for as long as your account is active and for any period required by law, then delete or anonymise it.",
      },
      {
        title: "Your rights",
        items: [
          "Access the personal data we hold about you.",
          "Ask us to correct inaccurate data.",
          "Ask us to delete your data, subject to legal requirements.",
          "Withdraw consent where processing is based on consent.",
        ],
      },
      {
        title: "Cookies",
        body: "We use cookies and similar technologies to run the platform. See our Cookie Policy for the full details.",
      },
      {
        title: "Changes to this policy",
        body: "We may update this policy from time to time. The date at the top shows when it was last revised.",
      },
    ],
  },

  terms: {
    meta: {
      title: "Terms of Service - Solid Warranture",
      description:
        "The terms that govern your use of the Solid Warranture platform, including account rules, fees and acceptable use.",
    },
    title: "Terms of Service",
    updated: "10 September 2026",
    intro:
      "These Terms of Service set out the rules for using the Solid Warranture platform. By opening an account or using the site, you agree to them.",
    sections: [
      {
        title: "Acceptance of terms",
        body: "By accessing or using Solid Warranture, you confirm you have read and agree to these Terms. If you do not agree, please do not use the platform.",
      },
      {
        title: "Eligibility",
        items: [
          "You are at least 18 years old.",
          "You are not resident in a jurisdiction where our services are restricted.",
          "You are using the platform for your own account.",
        ],
      },
      {
        title: "Your account",
        body: "You are responsible for keeping your login details safe and for all activity under your account. Tell us immediately if you suspect unauthorised access.",
      },
      {
        title: "Verification",
        body: "We run identity verification (KYC) before you can trade. You agree to provide accurate information and to update it if it changes.",
      },
      {
        title: "Trading and risk",
        body: "Trading financial markets involves significant risk, and you may lose some or all of your capital. See our Risk Disclosure for the full picture. AI-assisted signals are informational tools, not financial advice or a guarantee of results.",
      },
      {
        title: "Fees",
        body: "Fees are shown before you confirm a trade, and there are no sign-up fees. We may update fees by giving you notice.",
      },
      {
        title: "Acceptable use",
        items: [
          "You will not use the platform for fraud, market manipulation or any unlawful purpose.",
          "You will not attempt to gain unauthorised access to our systems.",
          "You will not use automated tools in a way that disrupts the service.",
        ],
      },
      {
        title: "Intellectual property",
        body: "The platform, its design and its content belong to Solid Warranture. You may use them for your personal trading, not for redistribution.",
      },
      {
        title: "Suspension and termination",
        body: "We may suspend or close an account if you breach these Terms or where the law requires it. You may close your account at any time.",
      },
      {
        title: "Limitation of liability",
        body: "To the extent permitted by law, Solid Warranture is not liable for losses arising from your trading decisions, market movements or interruptions beyond our control. Nothing in these Terms limits liability that cannot be limited by law.",
      },
      {
        title: "Changes to these terms",
        body: "We may update these Terms and will notify you of material changes. Continuing to use the platform after changes means you accept them.",
      },
    ],
  },

  risk: {
    meta: {
      title: "Risk Disclosure - Solid Warranture",
      description:
        "Understand the risks of trading crypto, forex, stocks, commodities and indices before you start. Plain-language risk disclosure.",
    },
    title: "Risk Disclosure",
    updated: "10 September 2026",
    intro:
      "Trading carries real risk. Please read this carefully before you deposit or trade. If anything is unclear, ask us or get independent advice.",
    sections: [
      {
        title: "You can lose your capital",
        body: "The value of investments can go down as well as up, and you may lose some or all of the money you deposit. Only trade with money you can afford to lose.",
      },
      {
        title: "Market volatility",
        body: "Prices of crypto, forex, stocks, commodities and indices can move quickly. Sharp moves can result in losses, including when a position closes at a level you did not expect.",
      },
      {
        title: "Margin trading",
        body: "Products traded on margin can magnify both gains and losses. A small market move can have a large effect on your account.",
      },
      {
        title: "AI-assisted signals are not advice",
        body: "Our AI signals are informational tools, not financial advice and not a guarantee of profit. Past performance does not predict future results. You are responsible for your own trading decisions.",
      },
      {
        title: "No guaranteed returns",
        body: "No platform, signal or strategy can promise returns. If anyone promises you a guaranteed profit, treat it as a red flag.",
      },
      {
        title: "Liquidity and technical risk",
        body: "In some conditions you may not be able to close a position at the price you want, and technical outages can delay orders.",
      },
      {
        title: "Seek advice",
        body: "This website is provided for informational purposes only and does not constitute financial, investment or legal advice. Before trading, consider your objectives, experience and risk appetite, and seek independent professional advice if necessary.",
      },
    ],
  },

  cookies: {
    meta: {
      title: "Cookie Policy - Solid Warranture",
      description:
        "How Solid Warranture uses cookies and similar technologies, and how you can manage them.",
    },
    title: "Cookie Policy",
    updated: "10 September 2026",
    intro:
      "This policy explains what cookies are, which ones we use, and how you can control them.",
    sections: [
      {
        title: "What cookies are",
        body: "Cookies are small text files placed on your device when you visit a website. They help the site remember you and understand how it is used.",
      },
      {
        title: "Cookies we use",
        items: [
          "Essential cookies: required for the site to work, including login and security.",
          "Preference cookies: remember choices such as your country and language.",
          "Analytics cookies: help us understand how the site is used so we can improve it.",
        ],
      },
      {
        title: "Why we use them",
        body: "We use cookies to keep the platform secure, remember your preferences and improve the experience. We do not use them to sell your data.",
      },
      {
        title: "Managing cookies",
        body: "You can control or delete cookies in your browser settings. Blocking essential cookies may stop parts of the platform from working.",
      },
      {
        title: "Changes to this policy",
        body: "We may update this policy from time to time. The date at the top shows when it was last revised.",
      },
    ],
  },
};

export const riskDisclosure = {
  title: "Risk disclosure",
  body: "Trading financial markets involves significant risk and may not be suitable for all investors. The value of investments can go down as well as up, and you may lose some or all of your capital. AI-assisted signals are informational tools, not guarantees of profit, and past performance is not a reliable indicator of future results. This website is provided for informational purposes only and does not constitute financial, investment or legal advice. Before trading, you should carefully consider your objectives, level of experience and risk appetite, and seek independent professional advice if necessary.",
} as const;

export const footer = {
  description:
    "Solid Warranture is an AI-powered automated trading platform that monitors live market data 24/7 across crypto, forex, equities and commodities - then either trades for you or hands you the signals to trade manually.",
  columns: [
    {
      title: "Explore",
      links: [
        { label: "Home", href: "/" },
        { label: "Product", href: "/product" },
        { label: "How it works", href: "/how-it-works" },
        { label: "Review", href: "/solid-warreture-review" },
        { label: "Contact", href: "/register" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy policy", href: "/privacy" },
        { label: "Terms of service", href: "/terms" },
        { label: "Risk disclosure", href: "/risk" },
        { label: "Cookie policy", href: "/cookies" },
      ],
    },
  ],
} as const;
