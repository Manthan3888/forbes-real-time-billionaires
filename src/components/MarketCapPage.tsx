"use client";

import { useMemo, useState } from "react";
import { getFilteredCompanies, getTotalMarketCap } from "@/lib/companies";
import type { FilterState } from "@/types/company";
import { CompanySearchBar } from "./CompanySearchBar";
import { CompanyFilters } from "./CompanyFilters";
import { CompanyTable } from "./CompanyTable";
import { CURRENCIES, CURRENCY_SYMBOL } from "@/data/companies";

const INITIAL_FILTERS: FilterState = {
  search: "",
  country: "",
  category: "All",
  sortBy: "rank",
  sortOrder: "desc",
};

export function MarketCapPage() {
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [currency, setCurrency] = useState<string>("INR");

  const filtered = useMemo(() => getFilteredCompanies(filters), [filters]);
  const totalCap = useMemo(() => getTotalMarketCap(filtered), [filtered]);
  const displayList = filtered.slice(0, 100);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/95 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/95">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                Largest Companies by Market Cap
              </h1>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium outline-none focus:border-emerald-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
              >
                {CURRENCIES.map((c) => (
                  <option key={c} value={c}>
                    {CURRENCY_SYMBOL[c]} {c}
                  </option>
                ))}
              </select>
            </div>
            <nav className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
              <a href="/" className="hover:text-zinc-900 dark:hover:text-zinc-200">Billionaires</a>
              <span aria-hidden>·</span>
              <span className="font-medium text-emerald-600 dark:text-emerald-400">Market Cap</span>
            </nav>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Companies: <strong>{filtered.length}</strong> · total market cap:{" "}
            <strong>{CURRENCY_SYMBOL[currency] ?? "₹"}{totalCap}</strong>
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="w-full sm:w-64">
              <CompanySearchBar
                value={filters.search}
                onChange={(search) => setFilters((f) => ({ ...f, search }))}
              />
            </div>
            <CompanyFilters
              country={filters.country}
              category={filters.category}
              sortBy={filters.sortBy}
              sortOrder={filters.sortOrder}
              onCountryChange={(country) => setFilters((f) => ({ ...f, country }))}
              onCategoryChange={(category) => setFilters((f) => ({ ...f, category }))}
              onSortChange={(sortBy) => setFilters((f) => ({ ...f, sortBy }))}
              onSortOrderToggle={() =>
                setFilters((f) => ({
                  ...f,
                  sortOrder: f.sortOrder === "asc" ? "desc" : "asc",
                }))
              }
            />
          </div>
        </div>

        <CompanyTable
          companies={displayList}
          page={1}
          totalCount={filtered.length}
          currency={currency}
        />
      </main>
    </div>
  );
}
