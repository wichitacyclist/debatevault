"use client";

import { useMemo, useState, useDeferredValue } from "react";
import { DebateRow } from "@/components/DebateList";
import {
  statesFor,
  yearsFor,
  type Debate,
  type DebateCategory,
} from "@/data/debates";

type FilterYear = "all" | number;
type FilterState = "all" | string;

export function VaultBrowser({
  initial,
  category,
}: {
  initial: Debate[];
  category: DebateCategory;
}) {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState<FilterYear>("all");
  const [state, setState] = useState<FilterState>("all");
  const deferredQuery = useDeferredValue(query);
  const years = useMemo(() => yearsFor(initial), [initial]);
  const states = useMemo(() => statesFor(initial), [initial]);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return initial.filter((d) => {
      if (year !== "all" && d.electionYear !== year) return false;
      if (state !== "all" && d.stateCode !== state) return false;
      if (!q) return true;
      const hay = [
        d.title,
        d.location,
        d.moderator,
        d.state ?? "",
        d.stateCode ?? "",
        ...d.candidates,
        ...d.parties,
        ...d.highlights,
        String(d.electionYear),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [deferredQuery, year, state, initial]);

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-white/8 pb-6">
        <label className="block flex-1">
          <span className="mb-2 block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-mist">
            Search{" "}
            {category === "presidential"
              ? "the vault"
              : category === "senate"
                ? "Senate races"
                : "governor races"}
          </span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              category === "presidential"
                ? "Candidate, year, city, moment…"
                : "State, candidate, year…"
            }
            className="w-full border-0 border-b border-white/20 bg-transparent pb-2 text-lg text-paper outline-none placeholder:text-mist/50 focus:border-filament"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          <YearChip active={year === "all"} onClick={() => setYear("all")}>
            All years
          </YearChip>
          {years.map((y) => (
            <YearChip key={y} active={year === y} onClick={() => setYear(y)}>
              {y}
            </YearChip>
          ))}
        </div>
        {category !== "presidential" && states.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <YearChip active={state === "all"} onClick={() => setState("all")}>
              All states
            </YearChip>
            {states.map((code) => (
              <YearChip
                key={code}
                active={state === code}
                onClick={() => setState(code)}
              >
                {code}
              </YearChip>
            ))}
          </div>
        )}
      </div>

      <div className="mt-2 flex items-baseline justify-between gap-4 py-3">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-mist">
          {filtered.length} debate{filtered.length === 1 ? "" : "s"}
        </p>
        <p className="text-xs text-mist/70">
          {category === "presidential"
            ? "Instant playback · archival footage"
            : "Most recent first · rolling calendar"}
        </p>
      </div>

      <div>
        {filtered.length === 0 ? (
          <p className="py-16 text-center text-mist">
            No debates match that search. Try a candidate name
            {category !== "presidential" ? ", state," : ""} or year.
          </p>
        ) : (
          filtered.map((debate, i) => (
            <DebateRow key={debate.id} debate={debate} index={i} />
          ))
        )}
      </div>
    </div>
  );
}

function YearChip({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-sm px-2.5 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] transition-colors ${
        active
          ? "bg-filament text-ink"
          : "bg-white/5 text-mist hover:bg-white/10 hover:text-paper"
      }`}
    >
      {children}
    </button>
  );
}
