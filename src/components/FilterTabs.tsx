"use client";

interface FilterTabsProps<T extends string> {
  items: T[];
  active: T | "All";
  onChange: (value: T | "All") => void;
  allLabel?: string;
}

export function FilterTabs<T extends string>({ items, active, onChange, allLabel = "All" }: FilterTabsProps<T>) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter options">
      <button
        type="button"
        onClick={() => onChange("All")}
        className={`focus-ring rounded-lg border px-3 py-2 text-sm font-medium transition ${
          active === "All"
            ? "border-cyan-300/55 bg-cyan-300/12 text-cyan-100"
            : "border-white/12 bg-white/[0.04] text-slate-300 hover:border-cyan-300/35 hover:text-white"
        }`}
      >
        {allLabel}
      </button>
      {items.map((item) => (
        <button
          type="button"
          key={item}
          onClick={() => onChange(item)}
          className={`focus-ring rounded-lg border px-3 py-2 text-sm font-medium transition ${
            active === item
              ? "border-cyan-300/55 bg-cyan-300/12 text-cyan-100"
              : "border-white/12 bg-white/[0.04] text-slate-300 hover:border-cyan-300/35 hover:text-white"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
