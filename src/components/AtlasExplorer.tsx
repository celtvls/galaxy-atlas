"use client";

import { useMemo, useState } from "react";
import { FilterTabs } from "@/components/FilterTabs";
import { ObjectCard } from "@/components/ObjectCard";
import { SearchBar } from "@/components/SearchBar";
import { objectTypes } from "@/data/objects";
import type { SpaceObject, SpaceObjectType } from "@/types/space";

type SortMode = "name" | "distance" | "diameter" | "mass";

interface AtlasExplorerProps {
  objects: SpaceObject[];
}

const sortLabels: Record<SortMode, string> = {
  name: "Name",
  distance: "Distance",
  diameter: "Size",
  mass: "Mass"
};

function valueOrInfinity(value?: number) {
  return typeof value === "number" && Number.isFinite(value) ? value : Number.POSITIVE_INFINITY;
}

export function AtlasExplorer({ objects }: AtlasExplorerProps) {
  const [query, setQuery] = useState("");
  const [activeType, setActiveType] = useState<SpaceObjectType | "All">("All");
  const [sortMode, setSortMode] = useState<SortMode>("name");

  const visibleObjects = useMemo(() => {
    const search = query.trim().toLowerCase();

    return objects
      .filter((object) => {
        const matchesType = activeType === "All" || object.type === activeType;
        const matchesSearch =
          search.length === 0 ||
          object.name.toLowerCase().includes(search) ||
          object.shortDescription.toLowerCase().includes(search);
        return matchesType && matchesSearch;
      })
      .sort((a, b) => {
        if (sortMode === "name") {
          return a.name.localeCompare(b.name);
        }
        if (sortMode === "distance") {
          return valueOrInfinity(a.metrics.distanceLy) - valueOrInfinity(b.metrics.distanceLy);
        }
        if (sortMode === "diameter") {
          return valueOrInfinity(a.metrics.diameterKm) - valueOrInfinity(b.metrics.diameterKm);
        }
        return valueOrInfinity(a.metrics.massEarth) - valueOrInfinity(b.metrics.massEarth);
      });
  }, [activeType, objects, query, sortMode]);

  return (
    <section className="space-y-8">
      <div className="cosmic-panel rounded-lg p-4 sm:p-5">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
          <SearchBar value={query} onChange={setQuery} placeholder="Search by object name or description" />
          <label className="block min-w-56">
            <span className="sr-only">Sort atlas objects</span>
            <select
              value={sortMode}
              onChange={(event) => setSortMode(event.target.value as SortMode)}
              className="focus-ring h-12 w-full rounded-lg border border-white/15 bg-slate-950 px-4 text-sm text-white transition hover:border-white/25"
            >
              {Object.entries(sortLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  Sort by {label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="mt-5">
          <FilterTabs items={objectTypes} active={activeType} onChange={setActiveType} />
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-slate-400">
          Showing <span className="font-semibold text-white">{visibleObjects.length}</span> of {objects.length} objects
        </p>
      </div>

      {visibleObjects.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visibleObjects.map((object) => (
            <ObjectCard key={object.id} object={object} />
          ))}
        </div>
      ) : (
        <div className="cosmic-panel rounded-lg p-10 text-center">
          <p className="text-lg font-semibold text-white">No objects found</p>
          <p className="mt-2 text-sm text-slate-400">Try a different name, category, or sort mode.</p>
        </div>
      )}
    </section>
  );
}
