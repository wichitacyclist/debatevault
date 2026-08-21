import type { Metadata } from "next";
import { CategoryTabs } from "@/components/CategoryTabs";
import { FeaturedStrip } from "@/components/DebateList";
import { VaultBrowser } from "@/components/VaultBrowser";
import { getDebatesByCategory, getFeaturedDebates } from "@/data/debates";

export const metadata: Metadata = {
  title: "Governor Debates",
  description:
    "U.S. gubernatorial debates on a rolling calendar — stream instantly in DebateVault.",
};

export default function GovernorsVaultPage() {
  const debates = getDebatesByCategory("governor");
  const featured = getFeaturedDebates("governor").slice(0, 6);

  return (
    <main className="flex-1 px-5 pb-20 pt-28 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <CategoryTabs active="governor" />
        <header className="mt-8 max-w-3xl">
          <h1 className="font-display text-4xl leading-tight text-paper sm:text-5xl">
            Governor races, ready to play
          </h1>
          <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">
            State mansion debates from recent cycles — sorted most recent
            first, filterable by state and year. Same table, same theater.
          </p>
        </header>

        {featured.length > 0 && (
          <section className="mt-12">
            <div className="mb-5 flex items-end justify-between gap-4">
              <h2 className="font-display text-2xl text-paper">On the calendar</h2>
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-mist">
                Start here
              </p>
            </div>
            <FeaturedStrip debates={featured} badge="Watch" />
          </section>
        )}

        <section className="mt-16">
          <h2 className="mb-6 font-display text-2xl text-paper">Full table</h2>
          <VaultBrowser initial={debates} category="governor" />
        </section>
      </div>
    </main>
  );
}
