"use client";

import { COUNTRIES, CATEGORIES } from "@/data/companies";
import type { SortField } from "@/types/company";

const SORT_OPTIONS: { value: SortField; label: string }[] = [
  { value: "rank", label: "Rank by Market Cap" },
  { value: "marketCap", label: "Market Cap" },
  { value: "name", label: "Name" },
  { value: "price", label: "Price" },
  { value: "todayPercent", label: "Today %" },
  { value: "country", label: "Country" },
];

export function CompanyFilters({
  country,
  category,
  sortBy,
  sortOrder,
  onCountryChange,
  onCategoryChange,
  onSortChange,
  onSortOrderToggle,
}: {
  country: string;
  category: string;
  sortBy: SortField;
  sortOrder: "asc" | "desc";
  onCountryChange: (v: string) => void;
  onCategoryChange: (v: string) => void;
  onSortChange: (v: SortField) => void;
  onSortOrderToggle: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <select
        value={country}
        onChange={(e) => onCountryChange(e.target.value)}
        className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
      >
        <option value="">All countries</option>
        {COUNTRIES.map((c) => (
          <option key={c.code} value={c.code}>
            {c.name}
          </option>
        ))}
      </select>
      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
      >
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <div className="flex items-center gap-1">
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortField)}
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={onSortOrderToggle}
          className="rounded-lg border border-zinc-300 bg-white p-2 text-zinc-600 transition hover:bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          title={sortOrder === "asc" ? "Ascending" : "Descending"}
        >
          {sortOrder === "asc" ? "↑" : "↓"}
        </button>
      </div>
    </div>
  );
}
