import type { Metadata } from "next";
import { CategoryTabs } from "@/components/CategoryTabs";
import { FeaturedStrip } from "@/components/DebateList";
import { VaultBrowser } from "@/components/VaultBrowser";
import { getDebatesByCategory, getFeaturedDebates } from "@/data/debates";

export const metadata: Metadata = {
  title: "Presidential Debates",
  description:
    "Landmark U.S. presidential debates from 1960 to today — stream instantly in DebateVault.",
};

export default function PresidentialVaultPage() {
  const debates = getDebatesByCategory("presidential");
  const featured = getFeaturedDebates("presidential").slice(0, 6);

  return (
    <main className="flex-1 px-5 pb-20 pt-28 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <CategoryTabs active="presidential" />
        <header className="mt-8 max-w-3xl">
          <h1 className="font-display text-4xl leading-tight text-paper sm:text-5xl">
            Presidential landmarks
          </h1>
          <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">
            The bookmark shelf — Kennedy–Nixon through Harris–Trump. Search by
            candidate, year, or city, then play instantly.
          </p>
        </header>

        <section id="featured" className="mt-12 scroll-mt-24">
          <div className="mb-5 flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl text-paper">Landmarks</h2>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-mist">
              Start here
            </p>
          </div>
          <FeaturedStrip debates={featured} />
        </section>

        <section className="mt-16">
          <h2 className="mb-6 font-display text-2xl text-paper">Full archive</h2>
          <VaultBrowser initial={debates} category="presidential" />
        </section>
      </div>
    </main>
  );
}
