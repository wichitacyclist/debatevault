type Props = {
  youtubeId: string;
  title: string;
};

export function DebatePlayer({ youtubeId, title }: Props) {
  return (
    <div className="theater relative overflow-hidden rounded-sm bg-black shadow-[0_0_0_1px_rgba(255,255,255,0.08)]">
      <div className="relative aspect-video w-full">
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0&modestbranding=1&color=white`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/40 to-transparent"
      />
    </div>
  );
}
