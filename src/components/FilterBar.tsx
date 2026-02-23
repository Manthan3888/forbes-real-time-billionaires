"use client";

import type { FilterSort } from "@/types/billionaire";

interface FilterBarProps {
  readonly sortFilter: FilterSort;
  readonly onSortFilter: (v: FilterSort) => void;
  readonly country: string;
  readonly onCountry: (v: string) => void;
  readonly industry: string;
  readonly onIndustry: (v: string) => void;
  readonly countries: string[];
  readonly industries: string[];
}

export function FilterBar({
  sortFilter,
  onSortFilter,
  country,
  onCountry,
  industry,
  onIndustry,
  countries,
  industries,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <span className="text-sm text-gray-500">Filter list by:</span>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onSortFilter(sortFilter === "oldest" ? "default" : "oldest")}
          className={`text-sm font-medium underline-offset-2 hover:underline ${
            sortFilter === "oldest" ? "text-black underline" : "text-gray-600"
          }`}
        >
          OLDEST
        </button>
        <button
          type="button"
          onClick={() => onSortFilter(sortFilter === "youngest" ? "default" : "youngest")}
          className={`text-sm font-medium underline-offset-2 hover:underline ${
            sortFilter === "youngest" ? "text-black underline" : "text-gray-600"
          }`}
        >
          YOUNGEST
        </button>
        <button
          type="button"
          onClick={() => onSortFilter(sortFilter === "women" ? "default" : "women")}
          className={`text-sm font-medium underline-offset-2 hover:underline ${
            sortFilter === "women" ? "text-black underline" : "text-gray-600"
          }`}
        >
          WOMEN
        </button>
        <div className="relative">
          <select
            value={country}
            onChange={(e) => onCountry(e.target.value)}
            className="appearance-none rounded border border-gray-300 bg-white py-1.5 pl-3 pr-8 text-sm text-gray-700 focus:border-gray-500 focus:outline-none"
          >
            <option value="">COUNTRY/TERRITORY</option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-400">
            ▼
          </span>
        </div>
        <div className="relative">
          <select
            value={industry}
            onChange={(e) => onIndustry(e.target.value)}
            className="appearance-none rounded border border-gray-300 bg-white py-1.5 pl-3 pr-8 text-sm text-gray-700 focus:border-gray-500 focus:outline-none"
          >
            <option value="">INDUSTRY</option>
            {industries.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-400">
            ▼
          </span>
        </div>
      </div>
    </div>
  );
}
