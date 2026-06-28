import type { Metadata } from "next";
import { EventsExplorer } from "@/components/EventsExplorer";
import { spaceEvents } from "@/data/events";

export const metadata: Metadata = {
  title: "Space Events"
};

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">Observation calendar</p>
        <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">Space Events</h1>
        <p className="mt-4 text-base leading-7 text-slate-400">
          Browse upcoming and approximate skywatching events, from meteor showers and eclipses to spacecraft mission
          milestones.
        </p>
      </div>
      <EventsExplorer events={spaceEvents} />
    </div>
  );
}
