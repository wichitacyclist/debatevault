"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { DebateCategory } from "@/data/debates";

const tabs: { id: DebateCategory; label: string; blurb: string; href: string }[] =
  [
    {
      id: "senate",
      label: "Senate",
      blurb: "Rolling races",
      href: "/vault/senate",
    },
    {
      id: "governor",
      label: "Governors",
      blurb: "State mansions",
      href: "/vault/governors",
    },
    {
      id: "presidential",
      label: "Presidential",
      blurb: "Landmark bookmarks",
      href: "/vault/presidential",
    },
    {
      id: "film-room",
      label: "Film Room",
      blurb: "Clips & analysis",
      href: "/vault/film-room",
    },
  ];

export function CategoryTabs({ active }: { active: DebateCategory }) {
  const router = useRouter();

  return (
    <div
      role="tablist"
      aria-label="Debate category"
      className="flex flex-wrap gap-2 border-b border-white/10 pb-1"
    >
      {tabs.map((tab) => {
        const selected = tab.id === active;
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={selected}
            onClick={() => router.push(tab.href)}
            className={`group relative px-1 pb-3 pr-5 text-left transition-colors sm:pr-6 ${
              selected ? "text-paper" : "text-mist hover:text-paper"
            }`}
          >
            <span className="font-display text-xl sm:text-3xl">{tab.label}</span>
            <span className="mt-1 block font-mono text-[0.65rem] uppercase tracking-[0.18em] opacity-70">
              {tab.blurb}
            </span>
            <span
              aria-hidden
              className={`absolute inset-x-0 bottom-0 h-0.5 transition-colors ${
                selected
                  ? "bg-filament"
                  : "bg-transparent group-hover:bg-white/20"
              }`}
            />
          </button>
        );
      })}
      <Link
        href="/vault"
        className="ml-auto self-end pb-3 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-mist transition-colors hover:text-filament"
      >
        Overview
      </Link>
    </div>
  );
}
