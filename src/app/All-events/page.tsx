import { SectionReveal } from "@/components/motion/SectionReveal";
import type { Metadata } from "next";
import { getEvents } from "./_lib/cms";
import { toCardData } from "./_lib/format";
import { EventsHero } from "./_components/EventsHero";
import { EventTracks } from "./_components/EventTracks";
import { FeaturedEvents } from "./_components/FeaturedEvents";
import { AllEventsDirectory } from "./_components/AllEventsDirectory";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Events",
  description:
    "Track what's next and revisit what shipped across MST Blockchain corporate summits, developer conferences, and CampusVerse university editions.",
};

export default async function AllEventsPage() {
  const events = (await getEvents()).map(toCardData);

  const shippedCount = events.filter((e) => e.phase === "past").length;
  const corporateImage =
    events.find((e) => e.category === "corporate" && e.featured && e.cardImage)?.cardImage ??
    events.find((e) => e.category === "corporate" && e.cardImage)?.cardImage;
  const universityImage = events.find((e) => e.category === "college" && e.cardImage)?.cardImage;

  return (
    <main className="flex-1 overflow-x-clip pt-[68px] sm:pt-[72px] bg-[#FFFFFF] dark:bg-[#000000] text-[#131314] dark:text-[#F5F5F5]">
      <SectionReveal />
      <EventsHero shippedCount={shippedCount} />
      <EventTracks corporateImage={corporateImage} universityImage={universityImage} />
      <FeaturedEvents events={events} />
      <AllEventsDirectory events={events} />
    </main>
  );
}
