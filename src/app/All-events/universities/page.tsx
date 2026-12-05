import { SectionReveal } from "@/components/motion/SectionReveal";
import type { Metadata } from "next";
import { getEvents, getEventsPageConfig } from "../_lib/cms";
import { CategoryEventsView } from "../_components/CategoryEventsView";
import { toCardData } from "../_lib/format";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Colleges & Universities",
  description:
    "CampusVerse editions and academic partnerships bringing blockchain concepts off the slides and onto the blackboard.",
};

export default async function UniversityEventsPage() {
  const [events, config] = await Promise.all([
    getEvents("college"),
    getEventsPageConfig("college"),
  ]);

  // Dedicated editorial hero image — CMS card images are often posters with baked-in text.
  const heroImage = "/images/section-developers.jpg";

  return (
    <main className="flex-1 overflow-x-clip pt-[68px] sm:pt-[72px] bg-[#FFFFFF] dark:bg-[#000000]">
      <SectionReveal />
      <CategoryEventsView
        events={events.map(toCardData)}
        heroLabel="University Events"
        heading={config.heading}
        subheading={config.subheading}
        heroImage={heroImage}
        listTitle="All CampusVerse Editions"
        listSubtitle="Showing college and university events only."
      />
    </main>
  );
}
