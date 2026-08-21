"use client";

import { useMemo, useState, useDeferredValue } from "react";
import { DebateRow } from "@/components/DebateList";
import {
  clipTypeLabel,
  clipTypesFor,
  statesFor,
  yearsFor,
  type ClipType,
  type Debate,
  type DebateCategory,
} from "@/data/debates";

type FilterYear = "all" | number;
type FilterState = "all" | string;
type FilterClip = "all" | ClipType;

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
  const [clipType, setClipType] = useState<FilterClip>("all");
  const deferredQuery = useDeferredValue(query);
  const years = useMemo(() => yearsFor(initial), [initial]);
  const states = useMemo(() => statesFor(initial), [initial]);
  const clipTypes = useMemo(() => clipTypesFor(initial), [initial]);
  const isStateRace = category === "senate" || category === "governor";
  const isFilmRoom = category === "film-room";

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return initial.filter((d) => {
      if (year !== "all" && d.electionYear !== year) return false;
      if (state !== "all" && d.stateCode !== state) return false;
      if (clipType !== "all" && d.clipType !== clipType) return false;
      if (!q) return true;
      const hay = [
        d.title,
        d.location,
        d.moderator,
        d.state ?? "",
        d.stateCode ?? "",
        d.clipType ?? "",
        ...d.candidates,
        ...d.parties,
        ...d.highlights,
        String(d.electionYear),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [deferredQuery, year, state, clipType, initial]);

  const searchLabel = isFilmRoom
    ? "Search the film room"
    : isStateRace
      ? category === "senate"
        ? "Senate races"
        : "governor races"
      : "the vault";

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-white/8 pb-6">
        <label className="block flex-1">
          <span className="mb-2 block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-mist">
            Search {searchLabel}
          </span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isFilmRoom
                ? "Moment, candidate, analysis…"
                : category === "presidential"
                  ? "Candidate, year, city, moment…"
                  : "State, candidate, year…"
            }
            className="w-full border-0 border-b border-white/20 bg-transparent pb-2 text-lg text-paper outline-none placeholder:text-mist/50 focus:border-filament"
          />
        </label>
        {isFilmRoom && clipTypes.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <Chip active={clipType === "all"} onClick={() => setClipType("all")}>
              All types
            </Chip>
            {clipTypes.map((t) => (
              <Chip
                key={t}
                active={clipType === t}
                onClick={() => setClipType(t)}
              >
                {clipTypeLabel(t)}s
              </Chip>
            ))}
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          <Chip active={year === "all"} onClick={() => setYear("all")}>
            All years
          </Chip>
          {years.map((y) => (
            <Chip key={y} active={year === y} onClick={() => setYear(y)}>
              {y}
            </Chip>
          ))}
        </div>
        {isStateRace && states.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <Chip active={state === "all"} onClick={() => setState("all")}>
              All states
            </Chip>
            {states.map((code) => (
              <Chip
                key={code}
                active={state === code}
                onClick={() => setState(code)}
              >
                {code}
              </Chip>
            ))}
          </div>
        )}
      </div>

      <div className="mt-2 flex items-baseline justify-between gap-4 py-3">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-mist">
          {filtered.length}{" "}
          {isFilmRoom
            ? filtered.length === 1
              ? "cut"
              : "cuts"
            : filtered.length === 1
              ? "debate"
              : "debates"}
        </p>
        <p className="text-xs text-mist/70">
          {isFilmRoom
            ? "Clips · highlights · analysis"
            : category === "presidential"
              ? "Instant playback · archival footage"
              : "Most recent first · rolling calendar"}
        </p>
      </div>

      <div>
        {filtered.length === 0 ? (
          <p className="py-16 text-center text-mist">
            No matches. Try another search
            {isFilmRoom ? " or type filter" : isStateRace ? ", state," : ""} or
            year.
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

function Chip({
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
