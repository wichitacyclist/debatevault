export function StageHero() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-ink" />
      <div className="stage-glow absolute inset-0" />
      <div className="absolute inset-0 opacity-[0.35]">
        <div className="spotlight spotlight-left" />
        <div className="spotlight spotlight-right" />
        <div className="spotlight spotlight-center" />
      </div>
      <svg
        className="absolute inset-x-0 bottom-0 h-[46%] w-full text-white/[0.06]"
        viewBox="0 0 1200 400"
        preserveAspectRatio="xMidYMax slice"
      >
        <path
          fill="currentColor"
          d="M0 400V280c80-20 160-60 240-55 90 6 140 70 230 72 95 2 150-68 250-70 110-2 170 75 270 70 85-4 140-50 210-57V400H0z"
        />
        <rect x="310" y="210" width="70" height="110" rx="2" fill="currentColor" opacity="0.55" />
        <rect x="820" y="210" width="70" height="110" rx="2" fill="currentColor" opacity="0.55" />
        <rect x="325" y="195" width="40" height="18" rx="1" fill="currentColor" opacity="0.7" />
        <rect x="835" y="195" width="40" height="18" rx="1" fill="currentColor" opacity="0.7" />
        <ellipse cx="600" cy="330" rx="220" ry="18" fill="currentColor" opacity="0.25" />
      </svg>
      <div className="film-grain absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/70" />
    </div>
  );
}
