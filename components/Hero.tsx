import { hero } from "@/lib/content";
import { Container } from "./ui";
import RegisterForm from "./RegisterForm";

export default function Hero() {
  return (
    <section id="top" className="hero-modern">
      <Container className="py-16 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-1.5 text-xs font-medium text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {hero.eyebrow}
            </span>

            <h1 className="mt-6 text-[2.5rem] font-bold leading-tight tracking-tight text-foreground">
              {hero.h1}
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              {hero.lead}
            </p>
            <p className="mt-3 max-w-xl text-base text-muted/90">{hero.sub}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={hero.primaryCta.href}
                className="inline-flex items-center justify-center rounded-xl bg-accent px-7 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-accent-2"
              >
                {hero.primaryCta.label}
              </a>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex items-center justify-center rounded-xl border border-border bg-white px-7 py-3 text-base font-semibold text-foreground transition-colors hover:bg-slate-50"
              >
                {hero.secondaryCta.label}
              </a>
            </div>

            <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
              {hero.proof.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <svg
                    className="h-4 w-4 text-emerald-600"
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
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <RegisterForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
