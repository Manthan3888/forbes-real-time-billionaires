"use client";

import Link from "next/link";
import type { Company } from "@/types/company";
import { CURRENCY_SYMBOL } from "@/data/companies";

const PAGE_SIZE = 100;

export function CompanyTable({
  companies,
  page = 1,
  totalCount,
  currency = "INR",
}: {
  companies: Company[];
  page?: number;
  totalCount: number;
  currency?: string;
}) {
  const symbol = CURRENCY_SYMBOL[currency] ?? "₹";
  const hasNext = page * PAGE_SIZE < totalCount;
  const startRank = (page - 1) * PAGE_SIZE + 1;

  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
      <table className="w-full min-w-[700px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/50">
            <th className="px-4 py-3 font-semibold text-zinc-600 dark:text-zinc-300">Rank</th>
            <th className="px-4 py-3 font-semibold text-zinc-600 dark:text-zinc-300">Name</th>
            <th className="px-4 py-3 font-semibold text-zinc-600 dark:text-zinc-300">Market Cap</th>
            <th className="px-4 py-3 font-semibold text-zinc-600 dark:text-zinc-300">Price</th>
            <th className="px-4 py-3 font-semibold text-zinc-600 dark:text-zinc-300">Today</th>
            <th className="px-4 py-3 font-semibold text-zinc-600 dark:text-zinc-300">Price (30d)</th>
            <th className="px-4 py-3 font-semibold text-zinc-600 dark:text-zinc-300">Country</th>
            <th className="px-4 py-3 font-semibold text-zinc-600 dark:text-zinc-300">Details</th>
          </tr>
        </thead>
        <tbody>
          {companies.map((c, i) => (
            <tr
              key={c.slug}
              className="border-b border-zinc-100 transition hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800/50"
            >
              <td className="px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">
                {startRank + i}
              </td>
              <td className="px-4 py-3">
                <Link
                  href={`/company/${c.slug}`}
                  className="flex items-center gap-2 font-medium text-zinc-900 hover:text-emerald-600 dark:text-zinc-100 dark:hover:text-emerald-400"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded bg-zinc-200 text-xs font-bold text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300">
                    {c.symbol.slice(0, 2)}
                  </span>
                  <span>{c.name}</span>
                  <span className="text-zinc-400 dark:text-zinc-500">{c.symbol}</span>
                </Link>
              </td>
              <td className="px-4 py-3 font-medium">
                {symbol}{c.marketCap}
              </td>
              <td className="px-4 py-3">{c.price}</td>
              <td className="px-4 py-3">
                <span
                  className={
                    c.todayPercentNum >= 0
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-red-600 dark:text-red-400"
                  }
                >
                  {c.todayPercent}
                </span>
              </td>
              <td className="px-4 py-3 text-zinc-500 dark:text-zinc-400">{c.price30dPercent}</td>
              <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{c.country}</td>
              <td className="px-4 py-3">
                <Link
                  href={`/company/${c.slug}`}
                  className="rounded bg-emerald-600 px-2 py-1 text-xs font-medium text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
                >
                  Details
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {companies.length === 0 && (
        <div className="py-16 text-center text-zinc-500 dark:text-zinc-400">
          No companies match your filters.
        </div>
      )}
      {companies.length > 0 && (
        <div className="flex items-center justify-between border-t border-zinc-200 px-4 py-3 dark:border-zinc-700">
          <span className="text-sm text-zinc-500 dark:text-zinc-400">
            Showing {companies.length} of {totalCount} companies
          </span>
          {hasNext && (
            <Link
              href={`/market-cap?page=${page + 1}`}
              className="text-sm font-medium text-emerald-600 hover:underline dark:text-emerald-400"
            >
              Next 100 →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
