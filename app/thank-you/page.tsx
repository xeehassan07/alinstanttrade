import type { Metadata } from "next";
import { thankYouPage } from "@/lib/content";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: thankYouPage.meta.title,
  description: thankYouPage.meta.description,
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "Thank you" },
          ]}
          eyebrow={thankYouPage.eyebrow}
          title={thankYouPage.h1}
          description={thankYouPage.lead}
          ctas={[{ label: thankYouPage.cta.label, href: thankYouPage.cta.href }]}
        />
      </main>
      <Footer />
    </>
  );
}
