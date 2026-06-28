import Link from "next/link";
import { ObjectCard } from "@/components/ObjectCard";
import { StatCard } from "@/components/StatCard";
import { eventTypes, spaceEvents } from "@/data/events";
import { featuredObjects, objectTypes, spaceObjects } from "@/data/objects";

export default function HomePage() {
  return (
    <div>
      <section className="mx-auto grid min-h-[calc(100vh-74px)] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.06fr_0.94fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200">Interactive cosmic atlas</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-normal text-white sm:text-7xl">
            Galaxy Atlas
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Explore planets, stars, galaxies and deep space objects.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/atlas"
              className="focus-ring rounded-lg border border-cyan-300/55 bg-cyan-300/14 px-5 py-3 text-center text-sm font-semibold text-cyan-100 shadow-glow transition hover:bg-cyan-300/20"
            >
              Open Atlas
            </Link>
            <Link
              href="/compare"
              className="focus-ring rounded-lg border border-white/15 bg-white/[0.06] px-5 py-3 text-center text-sm font-semibold text-white transition hover:border-violet-300/45 hover:bg-white/[0.09]"
            >
              Compare Objects
            </Link>
            <Link
              href="/events"
              className="focus-ring rounded-lg border border-white/15 bg-white/[0.06] px-5 py-3 text-center text-sm font-semibold text-white transition hover:border-cyan-300/45 hover:bg-white/[0.09]"
            >
              Space Events
            </Link>
          </div>
        </div>

        <div className="cosmic-panel relative overflow-hidden rounded-lg p-5">
          <div className="star-field absolute inset-0 opacity-30" />
          <div className="relative grid min-h-[26rem] place-items-center rounded-lg border border-white/10 bg-slate-950/40">
            <div className="absolute inset-x-10 top-10 h-px bg-gradient-to-r from-transparent via-cyan-200/70 to-transparent" />
            <div className="absolute inset-y-10 left-10 w-px bg-gradient-to-b from-transparent via-violet-300/60 to-transparent" />
            <div className="relative h-64 w-64 max-w-full rounded-full border border-cyan-200/25">
              <div className="absolute inset-6 rounded-full border border-violet-300/20" />
              <div className="absolute inset-16 rounded-full border border-white/12" />
              <div className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-200 via-blue-400 to-violet-500 shadow-glow" />
              <div className="absolute left-2 top-20 h-8 w-8 rounded-full bg-violet-300 shadow-violet" />
              <div className="absolute bottom-10 right-5 h-6 w-6 rounded-full bg-cyan-200 shadow-glow" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Atlas objects" value={String(spaceObjects.length)} detail="Local structured records ready for future API data." />
          <StatCard label="Categories" value={String(objectTypes.length)} detail="Planets, stars, galaxies, nebulae, moons, black holes, and exoplanets." />
          <StatCard label="Space events" value={String(spaceEvents.length)} detail={`${eventTypes.length} observing and mission event types.`} />
          <StatCard label="Study modes" value="4" detail="Browse, compare, follow events, and test knowledge." />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-200">Featured Objects</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Start with high-signal destinations</h2>
          </div>
          <Link href="/atlas" className="text-sm font-semibold text-cyan-200 transition hover:text-cyan-100">
            View full atlas
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {featuredObjects.map((object) => (
            <ObjectCard key={object.id} object={object} />
          ))}
        </div>
      </section>
    </div>
  );
}
