"use client";

import type { ObjectMetrics, SpaceObject } from "@/types/space";

interface ComparisonTableProps {
  left?: SpaceObject;
  right?: SpaceObject;
}

interface ComparisonRow {
  label: string;
  leftText: string;
  rightText: string;
  leftValue?: number;
  rightValue?: number;
}

function getBarWidth(value: number | undefined, other: number | undefined) {
  if (value === undefined || value <= 0) {
    return "0%";
  }

  const max = Math.max(value, other ?? 0);
  if (max <= 0) {
    return "0%";
  }

  return `${Math.max(8, Math.round((value / max) * 100))}%`;
}

function known(value: string) {
  return value && value.toLowerCase() !== "unknown" ? value : "Unknown";
}

function metricValue(metrics: ObjectMetrics, key: keyof ObjectMetrics) {
  const value = metrics[key];
  return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

export function ComparisonTable({ left, right }: ComparisonTableProps) {
  if (!left || !right) {
    return (
      <div className="cosmic-panel rounded-lg p-8 text-center text-slate-400">
        Choose two objects to unlock a side-by-side comparison.
      </div>
    );
  }

  const rows: ComparisonRow[] = [
    {
      label: "Type",
      leftText: left.type,
      rightText: right.type
    },
    {
      label: "Distance",
      leftText: known(left.distanceFromEarth),
      rightText: known(right.distanceFromEarth),
      leftValue: metricValue(left.metrics, "distanceLy"),
      rightValue: metricValue(right.metrics, "distanceLy")
    },
    {
      label: "Size",
      leftText: known(left.diameter),
      rightText: known(right.diameter),
      leftValue: metricValue(left.metrics, "diameterKm"),
      rightValue: metricValue(right.metrics, "diameterKm")
    },
    {
      label: "Mass",
      leftText: known(left.mass),
      rightText: known(right.mass),
      leftValue: metricValue(left.metrics, "massEarth"),
      rightValue: metricValue(right.metrics, "massEarth")
    },
    {
      label: "Temperature",
      leftText: known(left.temperature),
      rightText: known(right.temperature),
      leftValue: metricValue(left.metrics, "temperatureK"),
      rightValue: metricValue(right.metrics, "temperatureK")
    }
  ];

  return (
    <div className="cosmic-panel overflow-hidden rounded-lg">
      <div className="grid grid-cols-3 border-b border-white/10 bg-white/[0.04] text-sm font-semibold text-slate-300">
        <div className="px-4 py-3">Metric</div>
        <div className="px-4 py-3 text-cyan-100">{left.name}</div>
        <div className="px-4 py-3 text-violet-100">{right.name}</div>
      </div>

      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-1 gap-0 border-b border-white/10 last:border-b-0 md:grid-cols-3">
          <div className="bg-white/[0.025] px-4 py-4 text-sm font-semibold text-slate-300">{row.label}</div>
          <div className="px-4 py-4">
            <p className="text-sm text-white">{row.leftText}</p>
            {row.leftValue !== undefined ? (
              <div className="mt-3 h-2 rounded-full bg-white/10">
                <div
                  className="h-2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.5)]"
                  style={{ width: getBarWidth(row.leftValue, row.rightValue) }}
                />
              </div>
            ) : null}
          </div>
          <div className="px-4 py-4">
            <p className="text-sm text-white">{row.rightText}</p>
            {row.rightValue !== undefined ? (
              <div className="mt-3 h-2 rounded-full bg-white/10">
                <div
                  className="h-2 rounded-full bg-violet-300 shadow-[0_0_18px_rgba(196,181,253,0.5)]"
                  style={{ width: getBarWidth(row.rightValue, row.leftValue) }}
                />
              </div>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}
