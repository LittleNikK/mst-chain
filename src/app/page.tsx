import React from "react";
import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { UseCaseSection } from "@/components/home/UseCaseSection";
import { Industries } from "@/components/home/Industries";
import { BuildersSection } from "@/components/home/BuildersSection";
import { EcosystemSection } from "@/components/home/EcosystemSection";
import { BlogSection } from "@/components/home/BlogSection";
import { ReadyToBuildSection } from "@/components/home/ReadyToBuildSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { ScrollToTopButton } from "@/components/home/ScrollToTopButton";
import DigitalIdentityPage from "@/app/digital-identity/page";

export const metadata: Metadata = {
  title: "MST Blockchain — Enterprise Layer-1 Built for Real-World Scale",
  description:
    "Public, EVM-compatible Layer-1 blockchain powered by Proof of Staked Authority (PoSA). High-throughput infrastructure for enterprise, RWA tokenization, fractional validators, and Web3.",
};

export default function HomePage() {
  return (
    <main className="flex-1 bg-[#FFFFFF] dark:bg-[#000000] text-[#131314] dark:text-[#F5F5F5] overflow-x-clip">
      <HeroSection />
      <UseCaseSection />
      <EcosystemSection />
      <Industries />
      <BuildersSection />
      <BlogSection />
      <ReadyToBuildSection />
      <NewsletterSection />
      <DigitalIdentityPage />
      <ScrollToTopButton />
    </main>
  );
}
