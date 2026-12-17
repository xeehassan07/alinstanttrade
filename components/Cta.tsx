import { cta } from "@/lib/content";
import { Container } from "./ui";

export default function Cta({
  primaryHref = cta.primary.href,
  primaryExternal = false,
}: {
  primaryHref?: string;
  primaryExternal?: boolean;
} = {}) {
  return (
    <section id="get-started" className="py-20 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-accent-2 px-8 py-16 text-center">
          <div className="bg-grid-soft pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {cta.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-blue-100">
              {cta.body}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={primaryHref}
                {...(primaryExternal
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="inline-flex w-full items-center justify-center rounded-xl bg-white px-7 py-3.5 text-base font-semibold text-accent transition-colors hover:bg-blue-50 sm:w-auto"
              >
                {cta.primary.label}
              </a>
              <a
                href={cta.secondary.href}
                className="inline-flex w-full items-center justify-center rounded-xl border border-white/40 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
              >
                {cta.secondary.label}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
