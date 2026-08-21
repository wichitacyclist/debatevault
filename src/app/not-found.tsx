import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-5 py-32 text-center">
      <p className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-filament">
        404
      </p>
      <h1 className="mt-3 font-display text-4xl text-paper">
        Debate not in the vault
      </h1>
      <p className="mt-3 max-w-md text-mist">
        That recording isn’t catalogued yet. Return to the archive to keep
        watching.
      </p>
      <Link
        href="/vault"
        className="mt-8 rounded-sm bg-filament px-5 py-3 text-sm font-medium uppercase tracking-[0.16em] text-ink"
      >
        Browse archive
      </Link>
    </main>
  );
}
