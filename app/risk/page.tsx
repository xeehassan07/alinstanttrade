import type { Metadata } from "next";
import { legalPages } from "@/lib/content";
import { openGraphImage } from "@/lib/site";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: legalPages.risk.meta.title,
  description: legalPages.risk.meta.description,
  alternates: { canonical: "/risk" },
  openGraph: {
    ...openGraphImage,
    title: legalPages.risk.meta.title,
    description: legalPages.risk.meta.description,
    url: "/risk",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: legalPages.risk.meta.title,
    description: legalPages.risk.meta.description,
  },
};

export default function RiskPage() {
  return (
    <LegalPage page={legalPages.risk} pathname="/risk" label="Risk disclosure" />
  );
}
