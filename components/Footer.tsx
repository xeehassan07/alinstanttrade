import { footer, riskDisclosure } from "@/lib/content";
import { site, siteUrl } from "@/lib/site";
import { Container } from "./ui";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface-2">
      <Container className="py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(2,1fr)]">
          <div>
            <div className="flex items-center gap-2.5 font-semibold text-foreground">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-2 text-sm font-bold text-white">
                A
              </span>
              {site.name}
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {footer.description}
            </p>
          </div>

          {footer.columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="text-sm font-semibold text-foreground">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-border bg-white p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-muted">
            {riskDisclosure.title}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-muted">
            {riskDisclosure.body}
          </p>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden />
            <a href={siteUrl} className="hover:text-foreground">
              {siteUrl.replace(/^https?:\/\//, "")}
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
