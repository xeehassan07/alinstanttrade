import type { Metadata } from "next";
import { thankYouPage } from "@/lib/content";
import { site } from "@/lib/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Container, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: thankYouPage.meta.title,
  description: thankYouPage.meta.description,
  robots: { index: false, follow: false },
};

function CheckBadge() {
  return (
    <div className="animate-pop-in mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-100 shadow-[0_0_0_10px_rgba(16,185,129,0.08)]">
      <svg
        className="h-10 w-10 text-emerald-600"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M20 6L9 17l-5-5" />
      </svg>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="hero-blue">
          <Container className="py-12 sm:py-20">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-sm text-muted"
            >
              <a href="/" className="transition-colors hover:text-foreground">
                Home
              </a>
              <span aria-hidden>/</span>
              <span className="font-medium text-foreground">Thank you</span>
            </nav>

            <div className="mx-auto mt-10 max-w-2xl text-center sm:mt-14">
              <CheckBadge />
              <div className="mt-6">
                <Eyebrow>{thankYouPage.eyebrow}</Eyebrow>
              </div>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                {thankYouPage.h1}
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">
                {thankYouPage.lead}
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={thankYouPage.cta.href}
                  className="inline-flex items-center justify-center rounded-xl bg-accent px-7 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-accent-2"
                >
                  {thankYouPage.cta.label}
                </a>
                <a
                  href={thankYouPage.secondaryCta.href}
                  className="inline-flex items-center justify-center rounded-xl border border-border bg-white px-7 py-3 text-base font-semibold text-foreground transition-colors hover:bg-slate-50"
                >
                  {thankYouPage.secondaryCta.label}
                </a>
              </div>
            </div>
          </Container>
        </section>

        {/* What happens next */}
        <section className="py-16 sm:py-20">
          <Container>
            <div className="mx-auto max-w-3xl">
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {thankYouPage.nextTitle}
              </h2>
              <p className="mt-3 text-muted">{thankYouPage.nextIntro}</p>
            </div>

            <ol className="mx-auto mt-10 max-w-3xl space-y-4">
              {thankYouPage.nextSteps.map((step, i) => (
                <li
                  key={step.title}
                  className="flex items-start gap-4 rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-6"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent/10 font-mono text-sm font-semibold text-accent-2">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* Support note */}
        <section className="pb-20 sm:pb-24">
          <Container>
            <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-surface-2 p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-foreground">
                {thankYouPage.support.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {thankYouPage.support.text}
              </p>
              <a
                href={`mailto:${site.contact.email}`}
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
              >
                {site.contact.email}
              </a>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
