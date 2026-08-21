import { filmRoomDebates } from "@/data/film-room-debates";
import { governorDebates } from "@/data/governor-debates";
import { senateDebates } from "@/data/senate-debates";
import type { ClipType, Debate, DebateCategory } from "@/data/types";

export type {
  ClipType,
  Debate,
  DebateCategory,
  DebateKind,
} from "@/data/types";

export const debates: Debate[] = [
  {
    id: "1960-1",
    slug: "1960-kennedy-nixon-1",
    title: "The First Televised Debate",
    electionYear: 1960,
    date: "1960-09-26",
    category: "presidential",
    kind: "presidential",
    candidates: ["John F. Kennedy", "Richard Nixon"],
    parties: ["Democratic", "Republican"],
    location: "Chicago, Illinois",
    moderator: "Howard K. Smith",
    duration: "58 min",
    youtubeId: "gbrcRKqLSRw",
    source: "John F. Kennedy Library Foundation",
    significance:
      "Seventy million Americans watched politics become television. Style, composure, and the close-up shot entered the campaign forever.",
    highlights: [
      "First nationally televised presidential debate",
      "Domestic policy focus",
      "Defined the TV age of campaigns",
    ],
    featured: true,
  },
  {
    id: "1960-2",
    slug: "1960-kennedy-nixon-2",
    title: "Kennedy–Nixon II",
    electionYear: 1960,
    date: "1960-10-07",
    category: "presidential",
    kind: "presidential",
    candidates: ["John F. Kennedy", "Richard Nixon"],
    parties: ["Democratic", "Republican"],
    location: "Washington, D.C.",
    moderator: "Frank McGee",
    duration: "60 min",
    youtubeId: "fE61QJ3-GG8",
    source: "PBS NewsHour",
    significance:
      "Foreign policy took center stage as the Cold War framed every exchange.",
    highlights: ["Foreign policy", "Cold War framing", "Panel format"],
  },
  {
    id: "1960-4",
    slug: "1960-kennedy-nixon-4",
    title: "Kennedy–Nixon IV",
    electionYear: 1960,
    date: "1960-10-21",
    category: "presidential",
    kind: "presidential",
    candidates: ["John F. Kennedy", "Richard Nixon"],
    parties: ["Democratic", "Republican"],
    location: "New York City",
    moderator: "Quincy Howe",
    duration: "60 min",
    youtubeId: "-9cdRpE4KKc",
    source: "PBS NewsHour",
    significance:
      "The final meeting of the series that reinvented American campaigning.",
    highlights: ["Final 1960 debate", "Foreign affairs", "Closing arguments"],
  },
  {
    id: "1976-1",
    slug: "1976-carter-ford-1",
    title: "Carter–Ford: Domestic Policy",
    electionYear: 1976,
    date: "1976-09-23",
    category: "presidential",
    kind: "presidential",
    candidates: ["Jimmy Carter", "Gerald Ford"],
    parties: ["Democratic", "Republican"],
    location: "Philadelphia, Pennsylvania",
    moderator: "Edwin Newman",
    duration: "90 min",
    youtubeId: "xdQK78l3Xhc",
    source: "PBS NewsHour",
    significance:
      "Debates returned after a sixteen-year silence, with a post-Watergate nation watching closely.",
    highlights: ["Debates resume after 1960", "Economy", "Trust in government"],
  },
  {
    id: "1976-2",
    slug: "1976-carter-ford-2",
    title: "Carter–Ford: Foreign Policy",
    electionYear: 1976,
    date: "1976-10-06",
    category: "presidential",
    kind: "presidential",
    candidates: ["Jimmy Carter", "Gerald Ford"],
    parties: ["Democratic", "Republican"],
    location: "San Francisco, California",
    moderator: "Pauline Frederick",
    duration: "90 min",
    youtubeId: "fj5A38gKHfk",
    source: "PBS NewsHour",
    significance:
      "Ford’s Eastern Europe remark became one of the most studied debate moments in modern politics.",
    highlights: ["Eastern Europe gaffe", "Détente", "Foreign policy"],
    featured: true,
  },
  {
    id: "1980-reagan-carter",
    slug: "1980-reagan-carter",
    title: "Reagan–Carter",
    electionYear: 1980,
    date: "1980-10-28",
    category: "presidential",
    kind: "presidential",
    candidates: ["Ronald Reagan", "Jimmy Carter"],
    parties: ["Republican", "Democratic"],
    location: "Cleveland, Ohio",
    moderator: "Howard K. Smith",
    duration: "95 min",
    youtubeId: "_8YxFc_1b_0",
    source: "Ronald Reagan Presidential Foundation",
    significance:
      "“Are you better off than you were four years ago?” sealed a realignment and a new conservative era.",
    highlights: [
      "There you go again",
      "Are you better off?",
      "Iran hostage crisis backdrop",
    ],
    featured: true,
  },
  {
    id: "1984-1",
    slug: "1984-reagan-mondale-1",
    title: "Reagan–Mondale I",
    electionYear: 1984,
    date: "1984-10-07",
    category: "presidential",
    kind: "presidential",
    candidates: ["Ronald Reagan", "Walter Mondale"],
    parties: ["Republican", "Democratic"],
    location: "Louisville, Kentucky",
    moderator: "Barbara Walters",
    duration: "90 min",
    youtubeId: "ObDjMJdNGBw",
    source: "PBS NewsHour",
    significance:
      "Age became the unspoken subject—until Reagan answered it with one of debate history’s sharpest lines.",
    highlights: ["Age and leadership", "Deficit", "Social Security"],
  },
  {
    id: "1984-2",
    slug: "1984-reagan-mondale-2",
    title: "Reagan–Mondale II",
    electionYear: 1984,
    date: "1984-10-21",
    category: "presidential",
    kind: "presidential",
    candidates: ["Ronald Reagan", "Walter Mondale"],
    parties: ["Republican", "Democratic"],
    location: "Kansas City, Missouri",
    moderator: "Edwin Newman",
    duration: "90 min",
    youtubeId: "5SbsCaRYW6w",
    source: "PBS NewsHour",
    significance:
      "Reagan’s age joke — refusing to exploit Mondale’s “youth and inexperience” — became legend.",
    highlights: [
      "I will not make age an issue",
      "Foreign policy",
      "Closing arguments",
    ],
    featured: true,
  },
  {
    id: "1988-bush-dukakis",
    slug: "1988-bush-dukakis-2",
    title: "Bush–Dukakis II",
    electionYear: 1988,
    date: "1988-10-13",
    category: "presidential",
    kind: "presidential",
    candidates: ["George H. W. Bush", "Michael Dukakis"],
    parties: ["Republican", "Democratic"],
    location: "Los Angeles, California",
    moderator: "Bernard Shaw",
    duration: "90 min",
    youtubeId: "hHCUvx3tpnM",
    source: "PBS NewsHour",
    significance:
      "A stark death-penalty question and Dukakis’s cool reply became a case study in debate optics.",
    highlights: ["Death penalty question", "Crime", "Experience vs change"],
  },
  {
    id: "1992-2",
    slug: "1992-bush-clinton-perot-2",
    title: "Bush–Clinton–Perot Town Hall",
    electionYear: 1992,
    date: "1992-10-15",
    category: "presidential",
    kind: "presidential",
    candidates: ["George H. W. Bush", "Bill Clinton", "Ross Perot"],
    parties: ["Republican", "Democratic", "Independent"],
    location: "Richmond, Virginia",
    moderator: "Carole Simpson",
    duration: "90 min",
    youtubeId: "DidJk3D1RaI",
    source: "WFAA / archival broadcast",
    significance:
      "A three-way town hall that made voter questions — and candidate empathy — the whole show.",
    highlights: ["Town hall format", "Economy", "Three-way dynamic"],
    featured: true,
  },
  {
    id: "1996-1",
    slug: "1996-clinton-dole-1",
    title: "Clinton–Dole I",
    electionYear: 1996,
    date: "1996-10-06",
    category: "presidential",
    kind: "presidential",
    candidates: ["Bill Clinton", "Bob Dole"],
    parties: ["Democratic", "Republican"],
    location: "Hartford, Connecticut",
    moderator: "Jim Lehrer",
    duration: "90 min",
    youtubeId: "ffnQaODsgD4",
    source: "PBS NewsHour",
    significance:
      "A late-century clash over the role of government in a booming economy.",
    highlights: ["Taxes", "Medicare", "Character"],
  },
  {
    id: "2000-1",
    slug: "2000-bush-gore-1",
    title: "Bush–Gore I",
    electionYear: 2000,
    date: "2000-10-03",
    category: "presidential",
    kind: "presidential",
    candidates: ["George W. Bush", "Al Gore"],
    parties: ["Republican", "Democratic"],
    location: "Boston, Massachusetts",
    moderator: "Jim Lehrer",
    duration: "90 min",
    youtubeId: "HwQBeMUj_ps",
    source: "PBS NewsHour",
    significance:
      "Sighs, style, and Social Security set the tone for the closest modern election.",
    highlights: ["Social Security", "Tax cuts", "Debate stagecraft"],
  },
  {
    id: "2004-1",
    slug: "2004-bush-kerry-1",
    title: "Bush–Kerry I",
    electionYear: 2004,
    date: "2004-09-30",
    category: "presidential",
    kind: "presidential",
    candidates: ["George W. Bush", "John Kerry"],
    parties: ["Republican", "Democratic"],
    location: "Coral Gables, Florida",
    moderator: "Jim Lehrer",
    duration: "90 min",
    youtubeId: "WYpP-T0IcyA",
    source: "PBS NewsHour",
    significance:
      "Iraq, terrorism, and wartime leadership framed the first post-9/11 general-election debate.",
    highlights: ["Iraq War", "Homeland security", "Leadership"],
  },
  {
    id: "2008-1",
    slug: "2008-obama-mccain-1",
    title: "Obama–McCain I",
    electionYear: 2008,
    date: "2008-09-26",
    category: "presidential",
    kind: "presidential",
    candidates: ["Barack Obama", "John McCain"],
    parties: ["Democratic", "Republican"],
    location: "Oxford, Mississippi",
    moderator: "Jim Lehrer",
    duration: "90 min",
    youtubeId: "F-nNIEduEOw",
    source: "C-SPAN",
    significance:
      "A historic candidacy met a financial crisis — and the debate stage felt like a national hinge.",
    highlights: ["Financial crisis", "Foreign policy", "Change vs experience"],
    featured: true,
  },
  {
    id: "2012-1",
    slug: "2012-obama-romney-1",
    title: "Obama–Romney I",
    electionYear: 2012,
    date: "2012-10-03",
    category: "presidential",
    kind: "presidential",
    candidates: ["Barack Obama", "Mitt Romney"],
    parties: ["Democratic", "Republican"],
    location: "Denver, Colorado",
    moderator: "Jim Lehrer",
    duration: "93 min",
    youtubeId: "aYKKsRxhcro",
    source: "The Daily Conversation / PBS format archive",
    significance:
      "Romney’s aggressive opening reset expectations; Obama recalibrated in the debates that followed.",
    highlights: ["Economy", "Health care", "Role of government"],
  },
  {
    id: "2016-1",
    slug: "2016-clinton-trump-1",
    title: "Clinton–Trump I",
    electionYear: 2016,
    date: "2016-09-26",
    category: "presidential",
    kind: "presidential",
    candidates: ["Hillary Clinton", "Donald Trump"],
    parties: ["Democratic", "Republican"],
    location: "Hempstead, New York",
    moderator: "Lester Holt",
    duration: "95 min",
    youtubeId: "s7gDXtRS0jo",
    source: "CBS News",
    significance:
      "The first general-election debate of a campaign that remade American political media.",
    highlights: ["Economy", "Race and policing", "Temperament"],
    featured: true,
  },
  {
    id: "2016-3",
    slug: "2016-clinton-trump-3",
    title: "Clinton–Trump III",
    electionYear: 2016,
    date: "2016-10-19",
    category: "presidential",
    kind: "presidential",
    candidates: ["Hillary Clinton", "Donald Trump"],
    parties: ["Democratic", "Republican"],
    location: "Las Vegas, Nevada",
    moderator: "Chris Wallace",
    duration: "97 min",
    youtubeId: "ANT_ZBhpvtw",
    source: "C-SPAN",
    significance:
      "The final 2016 clash — Supreme Court, fitness, and the stakes of power.",
    highlights: ["Supreme Court", "Fitness for office", "Final exchange"],
  },
  {
    id: "2020-1",
    slug: "2020-trump-biden-1",
    title: "Trump–Biden I",
    electionYear: 2020,
    date: "2020-09-29",
    category: "presidential",
    kind: "presidential",
    candidates: ["Donald Trump", "Joe Biden"],
    parties: ["Republican", "Democratic"],
    location: "Cleveland, Ohio",
    moderator: "Chris Wallace",
    duration: "124 min",
    youtubeId: "wW1lY5jFNcQ",
    source: "C-SPAN",
    significance:
      "Interruptions, pandemic politics, and a nation watching under extraordinary strain.",
    highlights: ["COVID-19", "Supreme Court", "Race and unrest"],
    featured: true,
  },
  {
    id: "2020-2",
    slug: "2020-trump-biden-2",
    title: "Trump–Biden II",
    electionYear: 2020,
    date: "2020-10-22",
    category: "presidential",
    kind: "presidential",
    candidates: ["Donald Trump", "Joe Biden"],
    parties: ["Republican", "Democratic"],
    location: "Nashville, Tennessee",
    moderator: "Kristen Welker",
    duration: "90 min",
    youtubeId: "bPiofmZGb8o",
    source: "C-SPAN",
    significance:
      "Muted microphones and a tighter format produced a sharper, more watchable rematch.",
    highlights: ["Muted mics", "Economy", "COVID response"],
  },
  {
    id: "2024-1",
    slug: "2024-biden-trump",
    title: "Biden–Trump",
    electionYear: 2024,
    date: "2024-06-27",
    category: "presidential",
    kind: "presidential",
    candidates: ["Joe Biden", "Donald Trump"],
    parties: ["Democratic", "Republican"],
    location: "Atlanta, Georgia",
    moderator: "Jake Tapper & Dana Bash",
    duration: "90 min",
    youtubeId: "-v-8wJkmwBY",
    source: "CNN",
    significance:
      "An early general-election debate that instantly reshaped the 2024 race.",
    highlights: ["Age and capacity", "Democracy", "Economy"],
    featured: true,
  },
  {
    id: "2024-2",
    slug: "2024-harris-trump",
    title: "Harris–Trump",
    electionYear: 2024,
    date: "2024-09-10",
    category: "presidential",
    kind: "presidential",
    candidates: ["Kamala Harris", "Donald Trump"],
    parties: ["Democratic", "Republican"],
    location: "Philadelphia, Pennsylvania",
    moderator: "David Muir & Linsey Davis",
    duration: "90 min",
    youtubeId: "MAm5OCgZ6so",
    source: "ABC News simulcast",
    significance:
      "A mid-campaign reset after a nominee change — style, contrast, and national stakes on one stage.",
    highlights: ["Abortion", "Immigration", "Character"],
    featured: true,
  },
];


export const presidentialDebates = debates;

export const allDebates: Debate[] = [
  ...debates,
  ...senateDebates,
  ...governorDebates,
  ...filmRoomDebates,
].sort((a, b) => b.date.localeCompare(a.date));

export { senateDebates, governorDebates, filmRoomDebates };

export function yearsFor(list: Debate[]): number[] {
  return Array.from(new Set(list.map((d) => d.electionYear))).sort(
    (a, b) => b - a,
  );
}

export const electionYears = yearsFor(allDebates);

export function getDebatesByCategory(category: DebateCategory): Debate[] {
  const list = allDebates.filter((d) => d.category === category);
  if (category === "presidential") {
    return [...list].sort((a, b) => a.date.localeCompare(b.date));
  }
  return list;
}

export function getDebateBySlug(slug: string): Debate | undefined {
  return allDebates.find((d) => d.slug === slug);
}

export function getFeaturedDebates(
  category: DebateCategory = "presidential",
): Debate[] {
  return allDebates.filter((d) => d.featured && d.category === category);
}

export function getRelatedDebates(debate: Debate, limit = 3): Debate[] {
  const sameCategory = allDebates.filter(
    (d) => d.id !== debate.id && d.category === debate.category,
  );
  const related = sameCategory.filter((d) => {
    if (debate.category === "film-room") {
      return (
        d.clipType === debate.clipType ||
        d.electionYear === debate.electionYear ||
        d.candidates.some((c) => debate.candidates.includes(c))
      );
    }
    return (
      (debate.stateCode && d.stateCode === debate.stateCode) ||
      d.electionYear === debate.electionYear ||
      d.candidates.some((c) => debate.candidates.includes(c))
    );
  });
  return (related.length > 0 ? related : sameCategory).slice(0, limit);
}

export function statesFor(list: Debate[]): string[] {
  return Array.from(
    new Set(list.map((d) => d.stateCode).filter(Boolean) as string[]),
  ).sort();
}

export function clipTypesFor(list: Debate[]): ClipType[] {
  const order: ClipType[] = ["clip", "highlight", "analysis"];
  const present = new Set(
    list.map((d) => d.clipType).filter(Boolean) as ClipType[],
  );
  return order.filter((t) => present.has(t));
}

export function clipTypeLabel(type: ClipType): string {
  if (type === "clip") return "Clip";
  if (type === "highlight") return "Highlight";
  return "Analysis";
}

export function formatDebateDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${iso}T12:00:00`));
}

export function candidatesLabel(debate: Debate): string {
  if (debate.candidates.length === 3) {
    return `${debate.candidates[0]}, ${debate.candidates[1]} & ${debate.candidates[2]}`;
  }
  return `${debate.candidates[0]} vs ${debate.candidates[1]}`;
}
