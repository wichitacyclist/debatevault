export type BroadcastEra = "crt" | "ntsc" | "analog" | "early-hd" | "hd";

type Props = {
  youtubeId: string;
  title: string;
  /** Election / clip year — drives era palette when variant is "era". */
  year: number;
  /** YouTube cannot be sampled; default is era-tinted wash. */
  variant?: "era" | "gel";
  chyronTitle?: string;
  chyronMeta?: string;
};

/** Map a debate year to a broadcast-era gel wash. */
export function eraForYear(year: number): BroadcastEra {
  if (year < 1972) return "crt";
  if (year < 1990) return "ntsc";
  if (year < 2006) return "analog";
  if (year < 2018) return "early-hd";
  return "hd";
}

export function DebatePlayer({
  youtubeId,
  title,
  year,
  variant = "era",
  chyronTitle,
  chyronMeta,
}: Props) {
  const era = eraForYear(year);
  const stageClass =
    variant === "gel"
      ? "player-stage stage-gel theater"
      : "player-stage stage-era theater";

  return (
    <div
      className={stageClass}
      {...(variant === "era" ? { "data-era": era } : {})}
    >
      <div className="player-frame">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0&modestbranding=1&color=white`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>

      {(chyronTitle || chyronMeta) && (
        <div className="player-chyron">
          {chyronTitle ? <b>{chyronTitle}</b> : null}
          {chyronMeta ? <span>{chyronMeta}</span> : null}
        </div>
      )}
    </div>
  );
}
