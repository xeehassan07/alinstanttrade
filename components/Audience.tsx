import { audience } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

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
      className="h-5 w-5 shrink-0 text-slate-400"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function Audience() {
  return (
    <section id="who-its-for" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={audience.eyebrow}
          title={audience.title}
          body={audience.body}
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-8 shadow-sm">
            <h3 className="text-lg font-semibold text-foreground">
              {audience.forLabel}
            </h3>
            <ul className="mt-6 space-y-4">
              {audience.forYou.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check />
                  <span className="text-sm leading-relaxed text-muted">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-8 shadow-sm">
            <h3 className="text-lg font-semibold text-foreground">
              {audience.notForLabel}
            </h3>
            <ul className="mt-6 space-y-4">
              {audience.notForYou.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Cross />
                  <span className="text-sm leading-relaxed text-muted">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
