import type { Metadata } from "next";
import { registerPage } from "@/lib/content";
import { openGraphImage } from "@/lib/site";
import { RegisterJsonLd } from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RegisterForm from "@/components/RegisterForm";
import PageHero from "@/components/PageHero";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: registerPage.meta.title,
  description: registerPage.meta.description,
  alternates: { canonical: "/register" },
  openGraph: {
    ...openGraphImage,
    title: registerPage.meta.title,
    description: registerPage.meta.description,
    url: "/register",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: registerPage.meta.title,
    description: registerPage.meta.description,
  },
};

export default function RegisterPage() {
  return (
    <>
      <RegisterJsonLd />
      <Navbar />

      <main>
        <PageHero
          heroClass="hero-blue"
          containerClassName="py-4"
          wide
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "Register" },
          ]}
          eyebrow={registerPage.eyebrow}
          title={registerPage.h1}
          description={registerPage.lead}
        />

        <section className="pt-12 pb-28 sm:pt-16 sm:pb-36">
          <Container>
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              {/* Left: registration process */}
              <div className="min-w-0 lg:flex lg:flex-col">
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {registerPage.nextStepsTitle}
                </h2>
                <p className="mt-4 text-muted">{registerPage.nextStepsIntro}</p>

                <ol className="mt-8 space-y-6">
                  {registerPage.nextSteps.map((step, i) => (
                    <li key={step.title} className="flex gap-4">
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

                <div className="mt-8 rounded-2xl border border-border bg-surface-2 p-5 lg:mt-auto">
                  <h3 className="text-sm font-semibold text-foreground">
                    {registerPage.nextStepsNote.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {registerPage.nextStepsNote.text}
                  </p>
                </div>
              </div>

              {/* Right: registration form */}
              <div className="min-w-0">
                <RegisterForm />
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  );
}
