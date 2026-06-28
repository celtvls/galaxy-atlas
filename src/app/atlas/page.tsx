import type { Metadata } from "next";
import { AtlasExplorer } from "@/components/AtlasExplorer";
import { spaceObjects } from "@/data/objects";

export const metadata: Metadata = {
  title: "Atlas"
};

export default function AtlasPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">Object catalog</p>
        <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">Atlas</h1>
        <p className="mt-4 text-base leading-7 text-slate-400">
          Search, filter, and sort a local catalog of planets, stars, galaxies, nebulae, moons, black holes,
          and exoplanets.
        </p>
      </div>
      <AtlasExplorer objects={spaceObjects} />
    </div>
  );
}
