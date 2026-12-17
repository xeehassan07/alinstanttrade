import type { Metadata } from "next";
import { productPage } from "@/lib/content";
import { openGraphImage } from "@/lib/site";
import { ProductJsonLd } from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Container, SectionHeading } from "@/components/ui";
import PageHero from "@/components/PageHero";
import Sparkline from "@/components/illustrations/Sparkline";

export const metadata: Metadata = {
  title: productPage.meta.title,
  description: productPage.meta.description,
  alternates: { canonical: "/product" },
  openGraph: {
    ...openGraphImage,
    title: productPage.meta.title,
    description: productPage.meta.description,
    url: "/product",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: productPage.meta.title,
    description: productPage.meta.description,
  },
};

const icons: Record<string, React.ReactNode> = {
  spark: (
    <path d="M12 2l1.6 5.6L19 9.2l-5.4 1.6L12 16.4l-1.6-5.6L5 9.2l5.4-1.6L12 2z" />
  ),
  shield: (
    <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />
  ),
  tag: (
    <path d="M20 12l-8 8-9-9V3h8l9 9zM7.5 7.5h.01" />
  ),
  device: <path d="M4 6h16v10H4zM9 19h6" />,
  doc: <path d="M6 3h8l4 4v14H6V3zm8 0v4h4" />,
  chat: (
    <path d="M4 5h16v11H8l-4 4V5zm4 4v.01M12 9v.01M16 9v.01" />
  ),
  chart: <path d="M4 20V10m5 10V4m5 16v-7m5 16V8" />,
  bolt: <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />,
  gauge: (
    <path d="M12 14l4-4M4.5 19a9 9 0 1115 0" />
  ),
  list: (
    <path d="M8 6h13M8 12h13M8 18h13M4 6h.01M4 12h.01M4 18h.01" />
  ),
  bell: (
    <path d="M18 8a6 6 0 10-12 0c0 7-3 8-3 8h18s-3-1-3-8M10 21h4" />
  ),
  book: (
    <path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5zm2 14h13" />
  ),
};

/** Decorative price trends shown as sparklines on each market card. */
const trends: number[][] = [
  [10, 12, 11, 14, 13, 16, 18, 17, 20, 22, 24],
  [12, 11, 13, 12, 15, 14, 16, 18, 17, 19, 21],
  [8, 9, 11, 10, 12, 14, 13, 15, 14, 17, 18],
  [14, 13, 12, 13, 11, 12, 10, 11, 13, 12, 14],
  [9, 10, 12, 11, 13, 12, 14, 16, 15, 17, 19],
];

function FeatureCard({
  title,
  text,
  icon,
}: {
  title: string;
  text: string;
  icon: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
      <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10">
        <svg
          className="h-5 w-5 text-accent"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          {icons[icon] ?? icons.spark}
        </svg>
      </div>
      <h3 className="mt-4 text-base font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
    </div>
  );
}

function Check() {
  return (
    <svg
      className="h-5 w-5 shrink-0 text-emerald-600"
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

export default function ProductPage() {
  const page = productPage;

  return (
    <>
      <ProductJsonLd />
      <Navbar />

      <main>
        {/* Hero */}
        <PageHero
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "Product" },
          ]}
          eyebrow={page.eyebrow}
          title={page.h1}
          description={page.lead}
          sub={page.sub}
          ctas={[
            { label: page.primaryCta.label, href: page.primaryCta.href },
            {
              label: page.secondaryCta.label,
              href: page.secondaryCta.href,
              variant: "secondary",
            },
          ]}
        />

        {/* 1. Core Features */}
        <section id="core-features" className="py-20 sm:py-24">
          <Container>
            <SectionHeading
              eyebrow={page.coreFeatures.eyebrow}
              title={page.coreFeatures.title}
              body={page.coreFeatures.body}
            />
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {page.coreFeatures.items.map((feature) => (
                <FeatureCard
                  key={feature.title}
                  title={feature.title}
                  text={feature.text}
                  icon={feature.icon}
                />
              ))}
            </div>
          </Container>
        </section>

        {/* 2. Live market data */}
        <section
          id="live-market-data"
          className="border-y border-border bg-surface-2 py-20 sm:py-24"
        >
          <Container>
            <SectionHeading
              eyebrow={page.liveMarketData.eyebrow}
              title={page.liveMarketData.title}
              body={page.liveMarketData.body}
            />

            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {page.liveMarketData.items.map((item, i) => (
                <div
                  key={item.name}
                  className="min-w-0 rounded-2xl border border-border bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-xl text-accent"
                        aria-hidden
                      >
                        {item.symbol}
                      </span>
                      <h3 className="text-base font-semibold text-foreground">
                        {item.name}
                      </h3>
                    </div>
                    <Sparkline values={trends[i % trends.length]} />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {item.text}
                  </p>
                </div>
              ))}

              {/* Filler card to keep the 5-item grid balanced */}
              <div className="flex items-center justify-center rounded-2xl border border-dashed border-border p-6">
                <p className="text-center text-sm text-muted">
                  100+ markets across five asset classes, all in one account.
                </p>
              </div>
            </div>

            <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3">
              {page.liveMarketData.notes.map((note) => (
                <li
                  key={note}
                  className="flex items-center gap-2 text-sm font-medium text-foreground"
                >
                  <Check />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* 3. Advanced Tools */}
        <section id="advanced-tools" className="py-20 sm:py-24">
          <Container>
            <SectionHeading
              eyebrow={page.advancedTools.eyebrow}
              title={page.advancedTools.title}
              body={page.advancedTools.body}
            />
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {page.advancedTools.items.map((tool) => (
                <FeatureCard
                  key={tool.title}
                  title={tool.title}
                  text={tool.text}
                  icon={tool.icon}
                />
              ))}
            </div>
          </Container>
        </section>

        {/* 4. Step into Crypto! (CTA) */}
        <section className="py-20 sm:py-24">
          <Container>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-accent-2 px-8 py-16 text-center">
              <div className="bg-grid-soft pointer-events-none absolute inset-0" aria-hidden />
              <div className="relative">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">
                  {page.stepIntoCrypto.eyebrow}
                </span>
                <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {page.stepIntoCrypto.title}
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-lg text-blue-100">
                  {page.stepIntoCrypto.body}
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <a
                    href={page.stepIntoCrypto.primary.href}
                    className="inline-flex w-full items-center justify-center rounded-xl bg-white px-7 py-3.5 text-base font-semibold text-accent transition-colors hover:bg-blue-50 sm:w-auto"
                  >
                    {page.stepIntoCrypto.primary.label}
                  </a>
                  <a
                    href={page.stepIntoCrypto.secondary.href}
                    className="inline-flex w-full items-center justify-center rounded-xl border border-white/40 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
                  >
                    {page.stepIntoCrypto.secondary.label}
                  </a>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  );
}
