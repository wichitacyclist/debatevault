import Link from "next/link";
import { StageHero } from "@/components/StageHero";

export default function HomePage() {
  return (
    <main className="relative flex flex-1 flex-col">
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pb-20">
        <StageHero />

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <h1 className="hero-enter max-w-4xl font-display text-[clamp(3.6rem,14vw,8.5rem)] leading-[0.86] tracking-[-0.02em] text-paper drop-shadow-[0_8px_40px_rgba(0,0,0,0.65)]">
            Debate<span className="text-filament">Vault</span>
          </h1>
          <p className="hero-enter-delay mt-6 max-w-md text-base leading-relaxed text-paper/80 sm:text-lg">
            Presidential landmarks, rolling races, and a film room of clips —
            streamed instantly in your browser.
          </p>
          <div className="hero-enter-delay-2 mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/vault/presidential"
              className="rounded-sm bg-filament px-6 py-3.5 text-sm font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:bg-filament-bright"
            >
              Presidential
            </Link>
            <Link
              href="/vault/senate"
              className="rounded-sm border border-white/20 px-6 py-3.5 text-sm font-medium uppercase tracking-[0.16em] text-paper transition-colors hover:border-filament hover:text-filament"
            >
              Senate races
            </Link>
            <Link
              href="/vault/governors"
              className="rounded-sm border border-white/20 px-6 py-3.5 text-sm font-medium uppercase tracking-[0.16em] text-paper transition-colors hover:border-filament hover:text-filament"
            >
              Governors
            </Link>
            <Link
              href="/vault/film-room"
              className="rounded-sm border border-white/20 px-6 py-3.5 text-sm font-medium uppercase tracking-[0.16em] text-paper transition-colors hover:border-filament hover:text-filament"
            >
              Film Room
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
