import type { Metadata } from "next";
import { PageJsonLd } from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import WhatIs from "@/components/WhatIs";
import HowItWorks from "@/components/HowItWorks";
import Markets from "@/components/Markets";
import Features from "@/components/Features";
import Security from "@/components/Security";
import Comparison from "@/components/Comparison";
import Reviews from "@/components/Reviews";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "AI Trading Platform for Automated Trading",
  description:
    "Solid Warranture is an AI trading platform for automated trading across crypto, forex, stocks, commodities and indices, with automated market analysis, transparent pricing and 24/7 support.",
};

export default function Home() {
  return (
    <>
      <PageJsonLd />
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <WhatIs />
        <HowItWorks />
        <Markets />
        <Features />
        <Security />
        <Comparison />
        <Reviews />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
