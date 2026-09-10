import type { Metadata } from "next";
import { legalPages } from "@/lib/content";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: legalPages.privacy.meta.title,
  description: legalPages.privacy.meta.description,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: legalPages.privacy.meta.title,
    description: legalPages.privacy.meta.description,
    url: "/privacy",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: legalPages.privacy.meta.title,
    description: legalPages.privacy.meta.description,
  },
};

export default function PrivacyPage() {
  return (
    <LegalPage page={legalPages.privacy} pathname="/privacy" label="Privacy policy" />
  );
}
