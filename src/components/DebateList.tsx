import Link from "next/link";
import {
  candidatesLabel,
  clipTypeLabel,
  formatDebateDate,
  type Debate,
} from "@/data/debates";

export function DebateRow({
  debate,
  index = 0,
}: {
  debate: Debate;
  index?: number;
}) {
  const isStateRace =
    debate.category === "senate" || debate.category === "governor";
  const isFilmRoom = debate.category === "film-room";

  return (
    <Link
      href={`/vault/${debate.slug}`}
      className="debate-row group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-white/8 py-5 transition-colors hover:bg-white/[0.03] sm:gap-8 sm:py-6"
      style={{ animationDelay: `${Math.min(index, 12) * 40}ms` }}
    >
      <div className="w-14 shrink-0 font-mono text-xs tabular-nums text-mist sm:w-20">
        {isFilmRoom && debate.clipType ? (
          <span className="text-filament">
            {debate.clipType === "analysis"
              ? "ANL"
              : debate.clipType === "highlight"
                ? "HL"
                : "CLIP"}
          </span>
        ) : isStateRace ? (
          <span className="text-filament">{debate.stateCode}</span>
        ) : (
          debate.electionYear
        )}
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="font-display text-xl text-paper transition-colors group-hover:text-filament sm:text-2xl">
            {debate.title}
          </h3>
          {debate.featured && (
            <span className="text-[0.65rem] uppercase tracking-[0.2em] text-filament">
              {isFilmRoom
                ? "Essential"
                : isStateRace
                  ? "Watch"
                  : "Landmark"}
            </span>
          )}
          {(isStateRace || isFilmRoom) && (
            <span className="font-mono text-[0.65rem] tabular-nums tracking-[0.12em] text-mist">
              {debate.electionYear}
            </span>
          )}
        </div>
        <p className="mt-1 truncate text-sm text-mist">
          {isFilmRoom && debate.clipType
            ? clipTypeLabel(debate.clipType)
            : candidatesLabel(debate)}
          {isFilmRoom && (
            <>
              <span className="mx-2 text-white/20">·</span>
              {candidatesLabel(debate)}
            </>
          )}
          {!isFilmRoom && (
            <>
              <span className="mx-2 text-white/20">·</span>
              {formatDebateDate(debate.date)}
            </>
          )}
          <span className="mx-2 hidden text-white/20 sm:inline">·</span>
          <span className="hidden sm:inline">
            {isFilmRoom
              ? debate.source
              : isStateRace
                ? debate.state
                : debate.location}
          </span>
        </p>
      </div>
      <div className="flex items-center gap-3 text-mist transition-colors group-hover:text-paper">
        <span className="hidden font-mono text-xs tabular-nums md:inline">
          {debate.duration}
        </span>
        <span
          aria-hidden
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-all group-hover:border-filament group-hover:bg-filament group-hover:text-ink"
        >
          <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor">
            <path d="M1 1.5v11l9.5-5.5L1 1.5z" />
          </svg>
        </span>
      </div>
    </Link>
  );
}

export function FeaturedStrip({
  debates,
  badge = "Landmark",
}: {
  debates: Debate[];
  badge?: string;
}) {
  return (
    <div className="grid gap-px overflow-hidden rounded-sm bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
      {debates.map((debate) => (
        <Link
          key={debate.id}
          href={`/vault/${debate.slug}`}
          className="group relative min-h-[220px] overflow-hidden bg-ink-panel p-6 transition-colors hover:bg-ink-elevated sm:p-7"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-40 transition-opacity group-hover:opacity-70"
            style={{
              background: `
                radial-gradient(ellipse 80% 60% at 90% 10%, rgba(212,165,116,0.18), transparent 55%),
                radial-gradient(ellipse 70% 50% at 10% 90%, rgba(107,140,174,0.15), transparent 50%)
              `,
            }}
          />
          <div className="relative flex h-full flex-col justify-between">
            <div>
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-filament">
                {debate.category === "film-room" && debate.clipType
                  ? `${clipTypeLabel(debate.clipType)} · ${debate.electionYear} · ${badge}`
                  : debate.category === "senate" ||
                      debate.category === "governor"
                    ? `${debate.stateCode} · ${debate.electionYear} · ${badge}`
                    : `${debate.electionYear} · ${badge}`}
              </p>
              <h3 className="mt-3 font-display text-2xl leading-tight text-paper sm:text-[1.7rem]">
                {debate.title}
              </h3>
              <p className="mt-2 text-sm text-mist">
                {candidatesLabel(debate)}
              </p>
            </div>
            <p className="mt-6 line-clamp-3 text-sm leading-relaxed text-mist/90">
              {debate.significance}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
