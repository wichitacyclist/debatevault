import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DebatePlayer } from "@/components/DebatePlayer";
import { DebateRow } from "@/components/DebateList";
import {
  allDebates,
  candidatesLabel,
  formatDebateDate,
  getDebateBySlug,
  getRelatedDebates,
} from "@/data/debates";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return allDebates.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const debate = getDebateBySlug(slug);
  if (!debate) return { title: "Debate not found" };
  const place =
    debate.category === "senate" && debate.state
      ? ` · ${debate.state}`
      : "";
  return {
    title: `${debate.title} (${debate.electionYear}${place})`,
    description: debate.significance,
  };
}

export default async function DebatePage({ params }: Props) {
  const { slug } = await params;
  const debate = getDebateBySlug(slug);
  if (!debate) notFound();

  const related = getRelatedDebates(debate);
  const backHref =
    debate.category === "senate"
      ? "/vault/senate"
      : debate.category === "governor"
        ? "/vault/governors"
        : debate.category === "film-room"
          ? "/vault/film-room"
          : "/vault/presidential";
  const backLabel =
    debate.category === "senate"
      ? "Back to Senate"
      : debate.category === "governor"
        ? "Back to Governors"
        : debate.category === "film-room"
          ? "Back to Film Room"
          : "Back to Presidential";

  return (
    <main className="flex-1 px-5 pb-20 pt-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-mist transition-colors hover:text-filament"
        >
          ← {backLabel}
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.7fr)] lg:gap-12">
          <div>
            <DebatePlayer
              youtubeId={debate.youtubeId}
              title={`${debate.title} — ${candidatesLabel(debate)}`}
              year={debate.electionYear}
              chyronTitle={candidatesLabel(debate)}
              chyronMeta={`${formatDebateDate(debate.date)} · ${debate.source}`}
            />
          </div>

          <aside className="lg:pt-1">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-filament">
              {debate.category === "senate"
                ? `${debate.stateCode} · ${debate.electionYear} · Senate`
                : debate.category === "governor"
                  ? `${debate.stateCode} · ${debate.electionYear} · Governor`
                  : debate.category === "film-room" && debate.clipType
                    ? `${debate.clipType} · ${debate.electionYear} · Film Room`
                    : `${debate.electionYear} · ${debate.kind.replace("-", " ")}`}
            </p>
            <h1 className="mt-3 font-display text-4xl leading-[1.05] text-paper sm:text-5xl">
              {debate.title}
            </h1>
            <p className="mt-3 text-lg text-mist">
              {candidatesLabel(debate)}
            </p>
            <p className="mt-6 text-base leading-relaxed text-paper/90">
              {debate.significance}
            </p>

            <dl className="mt-8 space-y-4 border-t border-white/10 pt-6 text-sm">
              <Meta label="Date" value={formatDebateDate(debate.date)} />
              {debate.state && <Meta label="State" value={debate.state} />}
              <Meta label="Location" value={debate.location} />
              <Meta label="Moderator" value={debate.moderator} />
              <Meta label="Runtime" value={debate.duration} />
              <Meta label="Parties" value={debate.parties.join(" · ")} />
            </dl>

            <div className="mt-8">
              <h2 className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-mist">
                Moments
              </h2>
              <ul className="mt-3 space-y-2">
                {debate.highlights.map((h) => (
                  <li
                    key={h}
                    className="border-l-2 border-filament/50 pl-3 text-sm text-paper/85"
                  >
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="font-display text-2xl text-paper sm:text-3xl">
              Continue in the vault
            </h2>
            <div className="mt-4">
              {related.map((d, i) => (
                <DebateRow key={d.id} debate={d} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[7rem_1fr] gap-3">
      <dt className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-mist">
        {label}
      </dt>
      <dd className="text-paper/90">{value}</dd>
    </div>
  );
}
