export type DebateCategory = "presidential" | "senate" | "governor";

export type DebateKind =
  | "presidential"
  | "vice-presidential"
  | "senate"
  | "governor";

export type Debate = {
  id: string;
  slug: string;
  title: string;
  electionYear: number;
  date: string;
  category: DebateCategory;
  kind: DebateKind;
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
