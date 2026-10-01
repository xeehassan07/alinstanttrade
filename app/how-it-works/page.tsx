import type { Metadata } from "next";
import { howItWorksPage } from "@/lib/content";
import { openGraphImage } from "@/lib/site";
import { HowItWorksJsonLd } from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cta from "@/components/Cta";
import { Container, SectionHeading } from "@/components/ui";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: howItWorksPage.meta.title,
  description: howItWorksPage.meta.description,
  alternates: { canonical: "/how-it-works" },
  openGraph: {
    ...openGraphImage,
    title: howItWorksPage.meta.title,
    description: howItWorksPage.meta.description,
    url: "/how-it-works",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: howItWorksPage.meta.title,
    description: howItWorksPage.meta.description,
  },
};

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

export default function HowItWorksPage() {
  const page = howItWorksPage;

  return (
    <>
      <HowItWorksJsonLd />
      <Navbar />

      <main>
        {/* Hero - direct, self-contained answer for answer engines */}
        <PageHero
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "How it works" },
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

        {/* The four-step process */}
        <section className="py-20 sm:py-24">
          <Container>
            <SectionHeading
              eyebrow="The process"
              title="Four steps to your first trade"
              body="Everything you need to go from sign-up to a funded, monitored account - without the jargon."
            />

            <ol className="mt-14 grid gap-6 md:grid-cols-2">
              {page.steps.map((step, i) => (
                <li
                  key={step.title}
                  id={`step-${i + 1}`}
                  className="flex flex-col rounded-2xl border border-border bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent/10 font-mono text-sm font-semibold text-accent-2">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-full border border-border bg-surface-2 px-3 py-1 text-xs font-medium text-muted">
                      {step.time}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-border pt-4">
                    {step.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-muted"
                      >
                        <Check />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* Manual vs AI-assisted */}
        <section className="border-y border-border bg-surface-2 py-20 sm:py-24">
          <Container>
            <SectionHeading
              eyebrow={page.modes.eyebrow}
              title={page.modes.title}
              body={page.modes.body}
            />

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {page.modes.items.map((mode, i) => (
                <div
                  key={mode.title}
                  className="rounded-2xl border border-border bg-white p-8 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-lg text-accent"
                      aria-hidden
                    >
                      {i === 0 ? "✋" : "✦"}
                    </span>
                    <h3 className="text-lg font-semibold text-foreground">
                      {mode.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {mode.text}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Requirements + timeline */}
        <section className="py-20 sm:py-24">
          <Container>
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <SectionHeading
                  align="left"
                  eyebrow={page.requirements.eyebrow}
                  title={page.requirements.title}
                  body={page.requirements.body}
                />
                <ul className="mt-8 space-y-3">
                  {page.requirements.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-border bg-surface-2 px-4 py-3 text-sm text-foreground"
                    >
                      <Check />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <SectionHeading
                  align="left"
                  eyebrow={page.timeline.eyebrow}
                  title={page.timeline.title}
                  body={page.timeline.body}
                />
                <dl className="mt-8 overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
                  {page.timeline.items.map((item, i) => (
                    <div
                      key={item.label}
                      className={`flex items-center justify-between gap-4 px-5 py-4 ${
                        i !== 0 ? "border-t border-border" : ""
                      }`}
                    >
                      <dt className="text-sm font-medium text-foreground">
                        {item.label}
                      </dt>
                      <dd className="text-sm text-muted">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Container>
        </section>

        {/* FAQ - answer-engine friendly <details>/<summary> */}
        <section
          id="faq"
          className="border-y border-border bg-surface-2 py-20 sm:py-24"
        >
          <Container>
            <SectionHeading
              eyebrow="FAQ"
              title="How it works - questions answered"
              body="Direct answers to the most common questions about getting started on Al Instant Trade."
            />

            <div className="mx-auto mt-12 max-w-3xl divide-y divide-border rounded-2xl border border-border bg-white shadow-sm">
              {page.faqs.map((faq) => (
                <details key={faq.question} className="group px-6 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-foreground">
                    <span>{faq.question}</span>
                    <svg
                      className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-open:rotate-180"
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
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </Container>
        </section>

        <Cta />
      </main>

      <Footer />
    </>
  );
}
