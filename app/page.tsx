import type { Metadata } from "next";
import { PageJsonLd } from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import WhatIs from "@/components/WhatIs";
import Audience from "@/components/Audience";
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
  title: {
    absolute: "Solid Warranture | AI-Powered Automated Trading Platform",
  },
  description:
    "Solid Warranture is an AI-powered automated trading platform that monitors live market data 24/7 across crypto, forex, equities and commodities - then trades for you or hands you the signals to trade manually. $250 minimum deposit, no subscription fee.",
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
        <Audience />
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
