import Image from "next/image";

export function StageHero() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <Image
        src="/hero/debate-stage.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_42%] scale-[1.02]"
      />

      {/* cinematic grade — crush blacks, warm the lights */}
      <div className="absolute inset-0 bg-[#07090d]/45 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a0f08]/35 via-transparent to-[#061018]/50" />

      {/* keep brand type readable at the bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/25" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/80 to-transparent" />

      <div className="film-grain absolute inset-0 opacity-[0.12]" />
    </div>
  );
}
