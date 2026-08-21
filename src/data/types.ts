export type DebateCategory =
  | "presidential"
  | "senate"
  | "governor"
  | "film-room";

export type DebateKind =
  | "presidential"
  | "vice-presidential"
  | "senate"
  | "governor"
  | "clip"
  | "highlight"
  | "analysis";

export type ClipType = "clip" | "highlight" | "analysis";

export type Debate = {
  id: string;
  slug: string;
  title: string;
  electionYear: number;
  date: string;
  category: DebateCategory;
  kind: DebateKind;
  /** clip / highlight / analysis — Film Room only */
  clipType?: ClipType;
  /** Full state name for Senate / governor races */
  state?: string;
  stateCode?: string;
  candidates: [string, string] | [string, string, string];
  parties: string[];
  location: string;
  moderator: string;
  duration: string;
  youtubeId: string;
  source: string;
  significance: string;
  highlights: string[];
  featured?: boolean;
};
