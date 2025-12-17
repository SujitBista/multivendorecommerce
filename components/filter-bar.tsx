"use client";

type FilterBarProps = {
  filters?: { label: string; value: string }[];
};

export default function FilterBar({ filters = [] }: FilterBarProps) {
  return (
    <div className="card flex flex-wrap items-center gap-2 px-4 py-3">
      <span className="text-sm font-semibold text-slate-700">Filters</span>
      {filters.map((filter) => (
        <button
          key={filter.label}
          className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 hover:border-brand-300 hover:text-brand-700"
        >
          {filter.label}: {filter.value}
        </button>
      ))}
      <button className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-200">
        Clear
      </button>
    </div>
  );
}
