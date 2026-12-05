import { SectionReveal } from "@/components/motion/SectionReveal";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getEventBySlug, getEvents } from "../_lib/cms";
import { EventDetailView } from "../_components/EventDetailView";

export const revalidate = 300;

type Params = Promise<{ slug: string }>;

/** Pre-render every published event at build time; new CMS slugs render on demand. */
export async function generateStaticParams() {
  const events = await getEvents();
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return { title: "Event not found" };

  const description = event.metaDescription || event.excerpt;
  return {
    title: { absolute: event.metaTitle || `${event.title} | MST Blockchain Events` },
    description,
    keywords: event.metaKeywords.length ? event.metaKeywords : undefined,
    openGraph: {
      title: event.metaTitle || event.title,
      description,
      images: event.cardImage ? [{ url: event.cardImage }] : undefined,
      type: "article",
    },
  };
}

export default async function EventDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const [event, all] = await Promise.all([getEventBySlug(slug), getEvents()]);
  if (!event) notFound();

  // Same-track events first, then the rest — three cards.
  const others = all.filter((e) => e.slug !== event.slug);
  const more = [
    ...others.filter((e) => e.category === event.category),
    ...others.filter((e) => e.category !== event.category),
  ].slice(0, 3);

  return (
    <main className="flex-1 overflow-x-clip pt-[68px] sm:pt-[72px] bg-[#FFFFFF] dark:bg-[#000000]">
      <SectionReveal />
      <EventDetailView event={event} more={more} />
    </main>
  );
}
