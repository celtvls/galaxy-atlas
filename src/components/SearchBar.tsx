"use client";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder = "Search" }: SearchBarProps) {
  return (
    <label className="block">
      <span className="sr-only">{placeholder}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="focus-ring h-12 w-full rounded-lg border border-white/15 bg-white/[0.06] px-4 text-sm text-white placeholder:text-slate-500 transition hover:border-white/25"
      />
    </label>
  );
}
