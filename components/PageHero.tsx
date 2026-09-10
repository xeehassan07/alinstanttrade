import type { ReactNode } from "react";
import { Container, Eyebrow } from "./ui";

export type BreadcrumbItem = { label: string; href?: string };

export type HeroCta = {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
};

/**
 * Shared hero for every page except the home page. Renders a breadcrumb,
 * H1, description and optional CTAs on a consistent light background. Pass
 * `media` to drop in a right-hand visual (e.g. a dashboard mockup) or
 * `align="center"` for a centered, form-style hero.
 */
export default function PageHero({
  breadcrumb,
  eyebrow,
  title,
  description,
  sub,
  ctas,
  media,
  align = "left",
  heroClass = "hero-blue",
  containerClassName = "py-4",
  wide = true,
}: {
  breadcrumb: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  description: string;
  sub?: string;
  ctas?: HeroCta[];
  media?: ReactNode;
  align?: "left" | "center";
  heroClass?: string;
  containerClassName?: string;
  wide?: boolean;
}) {
  const centered = align === "center";
  const primaryCls =
    "inline-flex items-center justify-center rounded-xl bg-accent px-7 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-accent-2";
  const secondaryCls =
    "inline-flex items-center justify-center rounded-xl border border-border bg-white px-7 py-3 text-base font-semibold text-foreground transition-colors hover:bg-slate-50";

  return (
    <section id="top" className={heroClass}>
      <Container className={containerClassName}>
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-sm text-muted"
        >
          {breadcrumb.map((item, i) => (
            <span key={item.label} className="flex items-center gap-2">
              {i > 0 ? <span aria-hidden>/</span> : null}
              {item.href ? (
                <a
                  href={item.href}
                  className="transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              ) : (
                <span className="font-medium text-foreground">
                  {item.label}
                </span>
              )}
            </span>
          ))}
        </nav>

        <div
          className={`mt-8 ${
            media ? "grid items-center gap-12 lg:grid-cols-2 lg:gap-16" : ""
          }`}
        >
          <div
            className={
              centered ? "mx-auto max-w-2xl text-center" : wide ? "" : "max-w-2xl"
            }
          >
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              {title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              {description}
            </p>
            {sub ? (
              <p className="mt-3 text-base text-muted/90">{sub}</p>
            ) : null}

            {ctas && ctas.length > 0 ? (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {ctas.map((cta) => (
                  <a
                    key={cta.label}
                    href={cta.href}
                    className={
                      cta.variant === "secondary" ? secondaryCls : primaryCls
                    }
                  >
                    {cta.label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          {media ? <div>{media}</div> : null}
        </div>
      </Container>
    </section>
  );
}
