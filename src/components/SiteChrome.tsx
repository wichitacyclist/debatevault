"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const solid = pathname !== "/";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        solid
          ? "border-b border-white/8 bg-ink/90 backdrop-blur-md"
          : "bg-gradient-to-b from-ink/80 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="font-display text-[1.35rem] tracking-[0.04em] text-paper transition-opacity hover:opacity-80"
        >
          Debate<span className="text-filament">Vault</span>
        </Link>
        <nav className="flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-mist sm:gap-5 sm:text-[0.78rem] sm:tracking-[0.18em]">
          <Link
            href="/vault/senate"
            className={`transition-colors hover:text-paper ${
              pathname.startsWith("/vault/senate") ? "text-filament" : ""
            }`}
          >
            Senate
          </Link>
          <Link
            href="/vault/governors"
            className={`hidden transition-colors hover:text-paper sm:inline ${
              pathname.startsWith("/vault/governors") ? "text-filament" : ""
            }`}
          >
            Governors
          </Link>
          <Link
            href="/vault/film-room"
            className={`transition-colors hover:text-paper ${
              pathname.startsWith("/vault/film-room") ? "text-filament" : ""
            }`}
          >
            Film Room
          </Link>
          <Link
            href="/vault/presidential"
            className={`hidden transition-colors hover:text-paper md:inline ${
              pathname.startsWith("/vault/presidential") ? "text-filament" : ""
            }`}
          >
            Presidential
          </Link>
          <Link
            href="/vault"
            className="rounded-sm bg-filament px-3.5 py-2 text-ink transition-colors hover:bg-filament-bright"
          >
            Enter Vault
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-white/8 bg-ink-deep">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-xl text-paper">DebateVault</p>
          <p className="mt-1 max-w-md text-sm leading-relaxed text-mist">
            Full debates, rolling races, and a film room of clips and analysis —
            streamed instantly from public archival sources.
          </p>
        </div>
        <p className="text-xs uppercase tracking-[0.16em] text-mist/70">
          Footage courtesy of C-SPAN, PBS, local stations & public archives
        </p>
      </div>
    </footer>
  );
}
