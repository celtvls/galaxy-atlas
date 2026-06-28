"use client";

import { useMemo, useState } from "react";
import { ComparisonTable } from "@/components/ComparisonTable";
import type { SpaceObject } from "@/types/space";

interface CompareClientProps {
  objects: SpaceObject[];
}

export function CompareClient({ objects }: CompareClientProps) {
  const [leftSlug, setLeftSlug] = useState(objects[0]?.slug ?? "");
  const [rightSlug, setRightSlug] = useState(objects[1]?.slug ?? "");

  const left = useMemo(() => objects.find((object) => object.slug === leftSlug), [leftSlug, objects]);
  const right = useMemo(() => objects.find((object) => object.slug === rightSlug), [rightSlug, objects]);

  return (
    <section className="space-y-8">
      <div className="cosmic-panel grid gap-4 rounded-lg p-5 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-300">First object</span>
          <select
            value={leftSlug}
            onChange={(event) => setLeftSlug(event.target.value)}
            className="focus-ring h-12 w-full rounded-lg border border-white/15 bg-slate-950 px-4 text-sm text-white transition hover:border-cyan-300/35"
          >
            {objects.map((object) => (
              <option key={object.id} value={object.slug}>
                {object.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-300">Second object</span>
          <select
            value={rightSlug}
            onChange={(event) => setRightSlug(event.target.value)}
            className="focus-ring h-12 w-full rounded-lg border border-white/15 bg-slate-950 px-4 text-sm text-white transition hover:border-violet-300/35"
          >
            {objects.map((object) => (
              <option key={object.id} value={object.slug}>
                {object.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <ComparisonTable left={left} right={right} />
    </section>
  );
}
