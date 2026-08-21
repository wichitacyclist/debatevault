import type { Metadata } from "next";
import Link from "next/link";
import { FeaturedStrip } from "@/components/DebateList";
import {
  filmRoomDebates,
  getDebatesByCategory,
  getFeaturedDebates,
  governorDebates,
  presidentialDebates,
  senateDebates,
} from "@/data/debates";

export const metadata: Metadata = {
  title: "Archive",
  description:
    "Browse DebateVault — full debates, rolling races, and a film room of clips and analysis.",
};

export default function VaultPage() {
  const senateFeatured = getFeaturedDebates("senate").slice(0, 3);
  const governorFeatured = getFeaturedDebates("governor").slice(0, 3);
  const presidentialFeatured = getFeaturedDebates("presidential").slice(0, 3);
  const filmFeatured = getFeaturedDebates("film-room").slice(0, 3);
  const recentSenate = getDebatesByCategory("senate").slice(0, 6);

  return (
    <main className="flex-1 px-5 pb-20 pt-28 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="max-w-3xl">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-filament">
            The vault · {senateDebates.length} Senate · {governorDebates.length}{" "}
            Governors · {presidentialDebates.length} Presidential ·{" "}
            {filmRoomDebates.length} Film Room
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-paper sm:text-6xl">
            Four shelves. One theater.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">
            Full nights on the main shelves. Clips, highlights, and analysis in
            the Film Room — study the craft, then go watch the whole debate.
          </p>
        </header>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <CategoryCard
            href="/vault/senate"
            eyebrow="Live calendar"
            title="Senate"
            body={`${senateDebates.length} debates including the 2018 midterms.`}
          />
          <CategoryCard
            href="/vault/governors"
            eyebrow="State mansions"
            title="Governors"
            body={`${governorDebates.length} gubernatorial debates from recent cycles.`}
          />
          <CategoryCard
            href="/vault/presidential"
            eyebrow="Bookmarks"
            title="Presidential"
            body={`${presidentialDebates.length} landmarks from 1960 to today.`}
          />
          <CategoryCard
            href="/vault/film-room"
            eyebrow="Study hall"
            title="Film Room"
            body={`${filmRoomDebates.length} clips, highlights, and analysis cuts.`}
          />
        </div>

        <section className="mt-16">
          <div className="mb-5 flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl text-paper sm:text-3xl">
              Film Room · essential cuts
            </h2>
            <Link
              href="/vault/film-room"
              className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-mist transition-colors hover:text-filament"
            >
              Enter Film Room →
            </Link>
          </div>
          <FeaturedStrip debates={filmFeatured} badge="Essential" />
        </section>

        <section className="mt-16">
          <div className="mb-5 flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl text-paper sm:text-3xl">
              Senate · most recent
            </h2>
            <Link
              href="/vault/senate"
              className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-mist transition-colors hover:text-filament"
            >
              Full Senate table →
            </Link>
          </div>
          <FeaturedStrip debates={senateFeatured} badge="Recent" />
          <div className="mt-2">
            {recentSenate.slice(3).map((d) => (
              <Link
                key={d.id}
                href={`/vault/${d.slug}`}
                className="flex items-baseline justify-between gap-4 border-b border-white/8 py-4 text-sm transition-colors hover:text-filament"
              >
                <span className="min-w-0 truncate text-paper">
                  <span className="mr-3 font-mono text-xs text-filament">
                    {d.stateCode}
                  </span>
                  {d.title}
                  <span className="ml-2 text-mist">
                    {d.candidates[0]} vs {d.candidates[1]}
                  </span>
                </span>
                <span className="shrink-0 font-mono text-xs text-mist">
                  {d.electionYear}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <div className="mb-5 flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl text-paper sm:text-3xl">
              Governors · on the calendar
            </h2>
            <Link
              href="/vault/governors"
              className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-mist transition-colors hover:text-filament"
            >
              Full governor table →
            </Link>
          </div>
          <FeaturedStrip debates={governorFeatured} badge="Watch" />
        </section>

        <section id="featured" className="mt-16 scroll-mt-24">
          <div className="mb-5 flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl text-paper sm:text-3xl">
              Presidential · landmarks
            </h2>
            <Link
              href="/vault/presidential"
              className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-mist transition-colors hover:text-filament"
            >
              Full presidential archive →
            </Link>
          </div>
          <FeaturedStrip debates={presidentialFeatured} />
        </section>
      </div>
    </main>
  );
}

function CategoryCard({
  href,
  eyebrow,
  title,
  body,
}: {
  href: string;
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <Link
      href={href}
      className="group block border border-white/10 bg-ink-panel/60 p-6 transition-colors hover:border-filament/40 hover:bg-ink-elevated sm:p-7"
    >
      <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-filament">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl text-paper transition-colors group-hover:text-filament">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-mist">{body}</p>
    </Link>
  );
}
