import { BrandButton } from "@/components/ui/Button";
import { EVENTS_BASE_PATH } from "../_lib/format";

interface Track {
  tag: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  image: string;
}

export function EventTracks({
  corporateImage,
  universityImage,
}: {
  corporateImage?: string;
  universityImage?: string;
}) {
  const tracks: Track[] = [
    {
      tag: "corporate",
      title: "Corporate Events",
      body: "explore global summits, developer conferences, and enterprise keynotes from smart tech asia to token2049.",
      cta: "Explore Corporate Events",
      href: `${EVENTS_BASE_PATH}/corporate`,
      image: corporateImage || "/images/resource-hub-burst.jpg",
    },
    {
      tag: "university",
      title: "Colleges & Universities",
      body: "explore campusverse sessions bringing blockchain concepts off the slides and onto the blackboard.",
      cta: "Explore University Events",
      href: `${EVENTS_BASE_PATH}/universities`,
      image: universityImage || "/images/section-developers.jpg",
    },
  ];

  return (
    <section
      id="event-tracks"
      aria-label="Corporate and University Event Tracks"
      className="relative w-full py-16 lg:py-24 border-b overflow-hidden bg-[#F8F9FB] border-black/10 dark:bg-[#000000] dark:border-white/10"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-blueprint-ticks opacity-[0.6]" />
        <div className="absolute inset-0 bg-film-grain opacity-[0.04]" />
      </div>

      <div className="relative z-10 editorial-container flex flex-col gap-12">
        <div className="text-center max-w-[680px] mx-auto">
          <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.08] tracking-[-0.025em] text-[#131314] dark:text-[#ffffff]">
            Two Tracks. One Ecosystem.
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#4B5563] dark:text-[#9AA3A6]">
            Explore flagship corporate summits and hands-on university editions across the
            MST Blockchain network.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1060px] mx-auto w-full">
          {tracks.map((t) => (
            <div
              key={t.tag}
              className="group relative rounded-[28px] bg-[#161618] border border-white/10 overflow-hidden flex flex-col justify-between shadow-[0_24px_70px_rgba(15,23,42,0.18)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
            >
              <div className="relative z-10 p-8 sm:p-10 pb-4 flex flex-col items-start">
                <span className="inline-block rounded-full bg-white text-[#111315] px-4 py-1 text-[11.5px] font-semibold tracking-[-0.01em]">
                  {t.tag}
                </span>
                <h3 className="mt-5 text-[30px] sm:text-[36px] font-bold leading-[1.08] tracking-[-0.025em] text-white">
                  {t.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.55] text-[#9AA3A6] max-w-[400px]">
                  {t.body}
                </p>
                <div className="mt-6">
                  <BrandButton href={t.href} tone="light" size="compact">
                    {t.cta}
                  </BrandButton>
                </div>
              </div>

              <div className="relative h-[220px] sm:h-[250px] w-full overflow-hidden">
                <img
                  src={t.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#161618] via-[#161618]/20 to-transparent"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
