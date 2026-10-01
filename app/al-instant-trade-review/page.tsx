import type { Metadata } from "next";
import { reviewArticle } from "@/lib/content";
import { openGraphImage } from "@/lib/site";
import { ReviewArticleJsonLd } from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";
import { Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: reviewArticle.meta.title,
  description: reviewArticle.meta.description,
  alternates: { canonical: "/al-instant-trade-review" },
  openGraph: {
    ...openGraphImage,
    title: reviewArticle.meta.title,
    description: reviewArticle.meta.description,
    url: "/al-instant-trade-review",
    type: "article",
    publishedTime: reviewArticle.meta.datePublished,
    modifiedTime: reviewArticle.meta.dateModified,
  },
  twitter: {
    card: "summary_large_image",
    title: reviewArticle.meta.title,
    description: reviewArticle.meta.description,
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

function Cross() {
  return (
    <svg
      className="h-5 w-5 shrink-0 text-rose-500"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zM6.28 6.28a.75.75 0 011.06 0L10 8.94l2.66-2.66a.75.75 0 111.06 1.06L11.06 10l2.66 2.66a.75.75 0 11-1.06 1.06L10 11.06l-2.66 2.66a.75.75 0 01-1.06-1.06L8.94 10 6.28 7.34a.75.75 0 010-1.06z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function AlInstantTradeReviewPage() {
  const page = reviewArticle;
  const published = new Date(
    page.meta.datePublished + "T00:00:00Z",
  ).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <ReviewArticleJsonLd />
      <Navbar />

      <main>
        <article>
          {/* Hero - the direct verdict up top, for answer engines */}
          <PageHero
            breadcrumb={[
              { label: "Home", href: "/" },
              { label: "Al Instant Trade review" },
            ]}
            eyebrow={page.eyebrow}
            title={page.h1}
            description={page.lead}
            ctas={[
              { label: "Open your account", href: "/register" },
              {
                label: "See how it works",
                href: "/how-it-works",
                variant: "secondary",
              },
            ]}
          />

          {/* Disclosure + verdict box */}
          <section className="pt-12 pb-16 sm:pt-16 sm:pb-20">
            <Container>
              <div>
                <p className="text-sm text-muted/80">
                  {page.disclosure}{" "}
                  <span className="text-muted/60">Updated {published}.</span>
                </p>

                <div className="mt-8 rounded-2xl border border-accent/20 bg-accent/5 p-6 sm:p-8">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-2">
                    {page.verdict.label}
                  </span>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                    {page.verdict.headline}
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted">
                    {page.verdict.body}
                  </p>
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {page.verdict.facts.map((fact) => (
                      <li
                        key={fact}
                        className="flex items-start gap-2.5 text-sm text-foreground"
                      >
                        <Check />
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Container>
          </section>

          {/* What it is */}
          <section className="py-16 sm:py-20">
            <Container>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {page.whatIs.title}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">
                  {page.whatIs.body}
                </p>
              </div>
            </Container>
          </section>

          {/* How it works */}
          <section className="border-y border-border bg-surface-2 py-16 sm:py-20">
            <Container>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {page.howItWorks.title}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">
                  {page.howItWorks.body}
                </p>
                <ol className="mt-8 space-y-4">
                  {page.howItWorks.steps.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-4 rounded-xl border border-border bg-white p-5 shadow-sm"
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent/10 font-mono text-sm font-semibold text-accent-2">
                        {i + 1}
                      </span>
                      <p className="pt-1 text-base leading-relaxed text-foreground">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </Container>
          </section>

          {/* Legitimacy + signals + verify */}
          <section className="py-16 sm:py-20">
            <Container>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {page.legitimacy.title}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">
                  {page.legitimacy.body}
                </p>
              </div>

              <div className="mt-12">
                <SectionHeading
                  align="left"
                  eyebrow="Verifiable"
                  title={page.signals.title}
                  body={page.signals.intro}
                />
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {page.signals.items.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-border bg-white p-5 shadow-sm"
                    >
                      <h3 className="text-base font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-14">
                <SectionHeading
                  align="left"
                  eyebrow="Do your own checks"
                  title={page.verify.title}
                  body={page.verify.intro}
                />
                <ul className="mt-8 space-y-4">
                  {page.verify.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-4 rounded-xl border border-border bg-surface-2 p-5"
                    >
                      <span
                        className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-amber-100 text-base font-semibold text-amber-700"
                        aria-hidden
                      >
                        !
                      </span>
                      <p className="text-base leading-relaxed text-foreground">
                        {item}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Container>
          </section>

          {/* Red flags */}
          <section className="border-y border-border bg-surface-2 py-16 sm:py-20">
            <Container>
              <SectionHeading
                eyebrow="Stay safe"
                title={page.redFlags.title}
                body={page.redFlags.intro}
              />
              <div className="mt-10 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
                {page.redFlags.items.map((item) => (
                  <div key={item.flag} className="flex items-start gap-4 px-6 py-5">
                    <Cross />
                    <div>
                      <h3 className="text-base font-semibold text-foreground">
                        {item.flag}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {item.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Container>
          </section>

          {/* Pros and cons */}
          <section className="py-16 sm:py-20">
            <Container>
              <SectionHeading title={page.prosCons.title} eyebrow="At a glance" />
              <div className="mt-12 grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
                    Pros
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {page.prosCons.pros.map((pro) => (
                      <li key={pro} className="flex items-start gap-2.5 text-sm text-foreground">
                        <Check />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-6">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-rose-700">
                    Cons
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {page.prosCons.cons.map((con) => (
                      <li key={con} className="flex items-start gap-2.5 text-sm text-foreground">
                        <Cross />
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Container>
          </section>

          {/* Final verdict */}
          <section className="border-y border-border bg-surface-2 py-16 sm:py-20">
            <Container>
              <div className="rounded-2xl border border-border bg-white p-8 shadow-sm">
                <h2 className="text-2xl font-bold tracking-tight text-foreground">
                  {page.finalVerdict.title}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">
                  {page.finalVerdict.body}
                </p>
              </div>
            </Container>
          </section>

          {/* FAQ - answer-engine friendly <details>/<summary> */}
          <section id="faq" className="py-16 sm:py-20">
            <Container>
              <SectionHeading
                eyebrow="FAQ"
                title="Scam or legit - questions answered"
                body="Direct answers to the most common questions people search before they decide."
              />
              <div className="mt-12 divide-y divide-border rounded-2xl border border-border bg-white shadow-sm">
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
        </article>

        <Cta />
      </main>

      <Footer />
    </>
  );
}
