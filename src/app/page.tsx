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
import { getPosts } from "@/app/blogs/_lib/cms";

/** Re-check the CMS for new blog posts every 5 minutes. */
export const revalidate = 300;

export const metadata: Metadata = {
  title: "MST Blockchain — Enterprise Layer-1 Built for Real-World Scale",
  description:
    "Public, EVM-compatible Layer-1 blockchain powered by Proof of Staked Authority (PoSA). High-throughput infrastructure for enterprise, RWA tokenization, fractional validators, and Web3.",
};

export default async function HomePage() {
  const latestPosts = (await getPosts()).slice(0, 8).map((p) => ({
    id: p.slug,
    title: p.title,
    category: p.primaryCategory,
    description: p.excerpt,
    image: p.image,
    href: p.href,
  }));

  return (
    <main className="flex-1 bg-[#FFFFFF] dark:bg-[#000000] text-[#131314] dark:text-[#F5F5F5] overflow-x-clip">
      <HeroSection />
      <UseCaseSection />
      <EcosystemSection />
      <Industries />
      <BuildersSection />
      <BlogSection posts={latestPosts} />
      <ReadyToBuildSection className="lg:-mt-[max(0px,calc((100vh-600px)/2))]" />
      <NewsletterSection />
      <ScrollToTopButton />
    </main>
  );
}
