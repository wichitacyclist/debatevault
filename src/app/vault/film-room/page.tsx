import type { Metadata } from "next";
import { CategoryTabs } from "@/components/CategoryTabs";
import { FeaturedStrip } from "@/components/DebateList";
import { VaultBrowser } from "@/components/VaultBrowser";
import { getDebatesByCategory, getFeaturedDebates } from "@/data/debates";

export const metadata: Metadata = {
  title: "Film Room",
  description:
    "Debate clips, highlight reels, and analysis — the DebateVault film room.",
};

export default function FilmRoomPage() {
  const debates = getDebatesByCategory("film-room");
  const featured = getFeaturedDebates("film-room").slice(0, 6);
  const clips = debates.filter((d) => d.clipType === "clip").length;
  const highlights = debates.filter((d) => d.clipType === "highlight").length;
  const analysis = debates.filter((d) => d.clipType === "analysis").length;

  return (
    <main className="flex-1 px-5 pb-20 pt-28 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <CategoryTabs active="film-room" />
        <header className="mt-8 max-w-3xl">
          <h1 className="font-display text-4xl leading-tight text-paper sm:text-5xl">
            Film Room
          </h1>
          <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">
            The best cuts, highlight edits, and sharp analysis — a place to study
            debate craft, not just watch full nights. Filter by type and play
            instantly.
          </p>
          <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-mist">
            {clips} clips · {highlights} highlights · {analysis} analysis
          </p>
        </header>

        {featured.length > 0 && (
          <section className="mt-12">
            <div className="mb-5 flex items-end justify-between gap-4">
              <h2 className="font-display text-2xl text-paper">
                Essential cuts
              </h2>
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-mist">
                Start here
              </p>
            </div>
            <FeaturedStrip debates={featured} badge="Film Room" />
          </section>
        )}

        <section className="mt-16">
          <h2 className="mb-6 font-display text-2xl text-paper">Full table</h2>
          <VaultBrowser initial={debates} category="film-room" />
        </section>
      </div>
    </main>
  );
}
