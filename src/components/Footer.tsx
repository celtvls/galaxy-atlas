import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-void/70">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">Galaxy Atlas</p>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
            A local-first scientific showcase for exploring planets, stars, galaxies, nebulae, moons,
            black holes, and exoplanets.
          </p>
        </div>
        <div className="flex flex-wrap items-start gap-3 md:justify-end">
          {["Atlas", "Compare", "Events", "Quiz", "About"].map((label) => (
            <Link
              key={label}
              href={`/${label.toLowerCase()}`}
              className="rounded-lg border border-white/10 px-3 py-2 text-sm text-slate-300 transition hover:border-cyan-300/40 hover:text-white"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
