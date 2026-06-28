"use client";

import { useMemo, useState } from "react";
import { FilterTabs } from "@/components/FilterTabs";
import { eventTypes } from "@/data/events";
import type { SpaceEvent, SpaceEventType } from "@/types/space";

interface EventsExplorerProps {
  events: SpaceEvent[];
}

const interestStyles: Record<SpaceEvent["observationInterest"], string> = {
  Low: "border-slate-400/40 bg-slate-400/10 text-slate-200",
  Medium: "border-blue-300/40 bg-blue-300/10 text-blue-100",
  High: "border-cyan-300/45 bg-cyan-300/10 text-cyan-100",
  Exceptional: "border-violet-300/45 bg-violet-300/12 text-violet-100"
};

export function EventsExplorer({ events }: EventsExplorerProps) {
  const [activeType, setActiveType] = useState<SpaceEventType | "All">("All");

  const visibleEvents = useMemo(
    () =>
      events
        .filter((event) => activeType === "All" || event.type === activeType)
        .sort((a, b) => a.date.localeCompare(b.date)),
    [activeType, events]
  );

  return (
    <section className="space-y-8">
      <div className="cosmic-panel rounded-lg p-5">
        <FilterTabs items={eventTypes} active={activeType} onChange={setActiveType} />
      </div>

      {visibleEvents.length > 0 ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {visibleEvents.map((event) => (
            <article
              key={event.id}
              className="cosmic-panel rounded-lg p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <time className="text-sm font-semibold text-cyan-200" dateTime={event.date}>
                    {new Intl.DateTimeFormat("en", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                      timeZone: "UTC"
                    }).format(new Date(`${event.date}T00:00:00Z`))}
                  </time>
                  <h2 className="mt-2 text-xl font-semibold text-white">{event.title}</h2>
                </div>
                <span className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${interestStyles[event.observationInterest]}`}>
                  {event.observationInterest}
                </span>
              </div>
              <p className="mt-3 text-sm font-medium text-violet-100">{event.type}</p>
              <p className="mt-4 text-sm leading-6 text-slate-400">{event.description}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="cosmic-panel rounded-lg p-10 text-center">
          <p className="text-lg font-semibold text-white">No events in this category</p>
          <p className="mt-2 text-sm text-slate-400">Choose another event type to continue exploring.</p>
        </div>
      )}
    </section>
  );
}
