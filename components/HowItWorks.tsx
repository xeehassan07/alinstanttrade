import { steps } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-border bg-surface-2 py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title="Start trading in four steps"
          body="From sign-up to your first withdrawal, Al Instant Trade keeps the process simple and transparent."
        />

        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="relative rounded-2xl border border-border bg-white p-6 shadow-sm"
            >
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-accent/10 font-mono text-sm font-semibold text-accent-2">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
