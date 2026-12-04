/** Pixel-grid corner ornaments used on the red events hero (from the reference design). */
export function HeroCornerGrids() {
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        className="pointer-events-none absolute top-0 left-0 w-40 h-40 sm:w-56 sm:h-56 text-white/18"
        fill="none"
      >
        <path
          d="M0 44H220M0 88H176M0 132H132M0 176H88M44 0V220M88 0V176M132 0V132M176 0V88"
          stroke="currentColor"
          strokeWidth="1"
        />
        <rect x="0" y="0" width="44" height="44" fill="currentColor" fillOpacity="0.35" />
        <rect x="44" y="44" width="44" height="44" fill="currentColor" fillOpacity="0.25" />
        <rect x="88" y="0" width="44" height="44" fill="currentColor" fillOpacity="0.18" />
        <rect x="0" y="88" width="44" height="44" fill="currentColor" fillOpacity="0.18" />
        <rect x="132" y="44" width="44" height="44" fill="currentColor" fillOpacity="0.12" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        className="pointer-events-none absolute top-0 right-0 w-40 h-40 sm:w-56 sm:h-56 text-white/18"
        fill="none"
      >
        <path
          d="M0 44H220M44 88H220M88 132H220M132 176H220M44 0V88M88 0V132M132 0V176M176 0V220"
          stroke="currentColor"
          strokeWidth="1"
        />
        <rect x="176" y="0" width="44" height="44" fill="currentColor" fillOpacity="0.35" />
        <rect x="132" y="44" width="44" height="44" fill="currentColor" fillOpacity="0.25" />
        <rect x="88" y="0" width="44" height="44" fill="currentColor" fillOpacity="0.18" />
        <rect x="176" y="88" width="44" height="44" fill="currentColor" fillOpacity="0.18" />
        <rect x="44" y="44" width="44" height="44" fill="currentColor" fillOpacity="0.12" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        className="hidden sm:block pointer-events-none absolute bottom-0 left-0 w-44 h-44 lg:w-52 lg:h-52 text-white/14"
        fill="none"
      >
        <path
          d="M0 44H88M0 88H132M0 132H176M0 176H220M44 0V220M88 44V220M132 88V220M176 132V220"
          stroke="currentColor"
          strokeWidth="1"
        />
        <rect x="0" y="176" width="44" height="44" fill="currentColor" fillOpacity="0.3" />
        <rect x="44" y="132" width="44" height="44" fill="currentColor" fillOpacity="0.2" />
        <rect x="88" y="176" width="44" height="44" fill="currentColor" fillOpacity="0.14" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        className="hidden sm:block pointer-events-none absolute bottom-0 right-0 w-44 h-44 lg:w-52 lg:h-52 text-white/14"
        fill="none"
      >
        <path
          d="M132 44H220M88 88H220M44 132H220M0 176H220M44 132V220M88 88V220M132 44V220M176 0V220"
          stroke="currentColor"
          strokeWidth="1"
        />
        <rect x="176" y="176" width="44" height="44" fill="currentColor" fillOpacity="0.3" />
        <rect x="132" y="132" width="44" height="44" fill="currentColor" fillOpacity="0.2" />
        <rect x="88" y="176" width="44" height="44" fill="currentColor" fillOpacity="0.14" />
      </svg>
    </>
  );
}

