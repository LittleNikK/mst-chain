import Link from "next/link";

const DISPLAY_FONT =
  'Aeonik, var(--font-geist-sans), GeistSans, "GeistSans Fallback", sans-serif';

export const LEGAL_PAGES = [
  { label: "Privacy Policy", href: "/legal/privacy" },
  { label: "Terms of Use", href: "/legal/terms" },
  { label: "Important Notice", href: "/legal/notice" },
];

export interface LegalSection {
  heading: string;
  body: (string | string[])[];
}

export function LegalPage({
  title,
  intro,
  updated,
  current,
  sections,
}: {
  title: string;
  intro: string;
  updated: string;
  current: string;
  sections: LegalSection[];
}) {
  return (
    <main className="relative w-full pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="editorial-container">
        <div className="max-w-3xl">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e22b35]">
            Legal
          </span>
          <h1
            className="mt-3 text-[clamp(2.2rem,5vw,3.6rem)] font-black leading-[1.02] tracking-[-0.025em] text-[#131314] dark:text-white"
            style={{ fontFamily: DISPLAY_FONT }}
          >
            {title}
          </h1>
          <p className="mt-4 font-mono text-[12px] text-[#6B7280] dark:text-white/50">
            Last updated: {updated}
          </p>
          <p className="mt-6 text-[16px] leading-relaxed text-[#4B5563] dark:text-white/65">
            {intro}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[220px_1fr] lg:gap-16">
          <nav aria-label="Legal pages" className="lg:sticky lg:top-28 lg:self-start">
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {LEGAL_PAGES.map((p) => {
                const active = p.href === current;
                return (
                  <li key={p.href}>
                    <Link
                      href={p.href}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-[10px] px-3.5 py-2 text-[14px] font-medium transition-colors ${
                        active
                          ? "bg-[#e22b35]/10 text-[#e22b35]"
                          : "text-[#4B5563] hover:text-[#131314] dark:text-white/60 dark:hover:text-white"
                      }`}
                    >
                      {p.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <article className="max-w-3xl space-y-10">
            {sections.map((s, i) => (
              <section key={s.heading}>
                <h2
                  className="text-[20px] sm:text-[22px] font-bold tracking-[-0.015em] text-[#131314] dark:text-white"
                  style={{ fontFamily: DISPLAY_FONT }}
                >
                  <span className="mr-2 font-mono text-[13px] text-[#e22b35]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.heading}
                </h2>
                <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-[#4B5563] dark:text-white/65">
                  {s.body.map((b, j) =>
                    Array.isArray(b) ? (
                      <ul key={j} className="list-disc space-y-1.5 pl-5 marker:text-[#e22b35]">
                        {b.map((li) => (
                          <li key={li}>{li}</li>
                        ))}
                      </ul>
                    ) : (
                      <p key={j}>{b}</p>
                    ),
                  )}
                </div>
              </section>
            ))}
            <p className="border-t border-[#131314]/10 pt-6 text-[14px] text-[#6B7280] dark:border-white/10 dark:text-white/50">
              Questions? Contact us at{" "}
              <a href="mailto:support@mstblockchain.com" className="text-[#e22b35] hover:underline">
                support@mstblockchain.com
              </a>
              .
            </p>
          </article>
        </div>
      </div>
    </main>
  );
}
