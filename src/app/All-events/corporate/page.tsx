import { SectionReveal } from "@/components/motion/SectionReveal";
import type { Metadata } from "next";
import { getEvents, getEventsPageConfig } from "../_lib/cms";
import { CategoryEventsView } from "../_components/CategoryEventsView";
import { toCardData } from "../_lib/format";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Corporate Events & Global Summits",
  description:
    "MST Blockchain summit presentations, developer conferences, validator bootcamps, and industry collaborations across India and global Web3 hubs.",
};

export default async function CorporateEventsPage() {
  const [events, config] = await Promise.all([
    getEvents("corporate"),
    getEventsPageConfig("corporate"),
  ]);

  // Dedicated editorial hero image — CMS card images are often posters with baked-in text.
  const heroImage = "/images/section-enterprise.jpg";

  return (
    <main className="flex-1 overflow-x-clip pt-[68px] sm:pt-[72px] bg-[#FFFFFF] dark:bg-[#000000]">
      <SectionReveal />
      <CategoryEventsView
        events={events.map(toCardData)}
        heroLabel="Corporate Events"
        heading={config.heading}
        subheading={config.subheading}
        heroImage={heroImage}
        listTitle="All Corporate Summits"
        listSubtitle="Showing corporate summits, exhibitions, and developer conferences only."
      />
    </main>
  );
}
