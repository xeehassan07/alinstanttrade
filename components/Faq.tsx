import { faqs } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

/**
 * FAQ rendered with native <details>/<summary> - fully crawlable and usable
 * with JavaScript disabled, with complete answers present in the HTML source.
 * This is what makes the page answer-engine friendly (AEO/GEO).
 */
export default function Faq() {
  return (
    <section id="faq" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked questions"
          body="Quick, direct answers to the questions traders ask most."
        />

        <div className="mx-auto mt-12 max-w-3xl divide-y divide-border rounded-2xl border border-border bg-white shadow-sm">
          {faqs.map((faq) => (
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
  );
}
