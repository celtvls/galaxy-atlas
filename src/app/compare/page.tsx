import type { Metadata } from "next";
import { CompareClient } from "@/components/CompareClient";
import { spaceObjects } from "@/data/objects";

export const metadata: Metadata = {
  title: "Compare"
};

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-200">Object comparison</p>
        <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">Compare Objects</h1>
        <p className="mt-4 text-base leading-7 text-slate-400">
          Select two objects and compare type, distance, size, mass, and temperature. Missing values are shown as
          Unknown.
        </p>
      </div>
      <CompareClient objects={spaceObjects} />
    </div>
  );
}
