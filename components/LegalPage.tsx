import type { LegalPageContent } from "@/lib/content";
import { LegalJsonLd } from "@/components/JsonLd";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageHero from "./PageHero";
import { Container } from "./ui";

export default function LegalPage({
  page,
  pathname,
  label,
}: {
  page: LegalPageContent;
  pathname: string;
  label: string;
}) {
  return (
    <>
      <LegalJsonLd
        pathname={pathname}
        title={page.meta.title}
        description={page.meta.description}
        label={label}
      />
      <Navbar />

      <main>
        {/* Hero */}
        <PageHero
          breadcrumb={[
            { label: "Home", href: "/" },
            { label },
          ]}
          title={page.title}
          description={page.intro}
          sub={`Last updated ${page.updated}.`}
        />

        {/* Sections */}
        <section className="py-16 sm:py-20">
          <Container>
            <div className="mx-auto max-w-3xl space-y-10">
              {page.sections.map((section) => (
                <div key={section.title}>
                  <h2 className="text-xl font-semibold tracking-tight text-foreground">
                    {section.title}
                  </h2>
                  {section.body ? (
                    <p className="mt-3 leading-relaxed text-muted">
                      {section.body}
                    </p>
                  ) : null}
                  {section.items ? (
                    <ul className="mt-3 space-y-2.5">
                      {section.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-muted"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            aria-hidden
                          />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  );
}
