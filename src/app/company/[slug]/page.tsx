import Link from "next/link";
import { notFound } from "next/navigation";
import { getCompanyBySlug } from "@/lib/companies";
import { CURRENCY_SYMBOL } from "@/data/companies";

export async function generateStaticParams() {
  const { COMPANIES } = await import("@/data/companies");
  return COMPANIES.map((c) => ({ slug: c.slug }));
}

export default async function CompanyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) notFound();

  const symbol = CURRENCY_SYMBOL["INR"] ?? "₹";

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6">
          <Link
            href="/market-cap"
            className="inline-flex items-center gap-1 text-sm text-zinc-600 hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400"
          >
            ← Back to all companies
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
          <div className="flex flex-wrap items-start gap-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-zinc-200 text-2xl font-bold text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300">
              {company.symbol.slice(0, 2)}
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                {company.name}
              </h1>
              <p className="mt-1 text-zinc-500 dark:text-zinc-400">
                {company.symbol} · {company.country}
                {company.category && ` · ${company.category}`}
              </p>
            </div>
          </div>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800/50">
              <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Market Cap
              </dt>
              <dd className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {symbol}{company.marketCap}
              </dd>
            </div>
            <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800/50">
              <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Price
              </dt>
              <dd className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {company.price}
              </dd>
            </div>
            <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800/50">
              <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Today
              </dt>
              <dd
                className={`mt-1 text-lg font-semibold ${
                  company.todayPercentNum >= 0
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-red-600 dark:text-red-400"
                }`}
              >
                {company.todayPercent}
              </dd>
            </div>
            <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800/50">
              <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Rank
              </dt>
              <dd className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                #{company.rank}
              </dd>
            </div>
            <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800/50">
              <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Country
              </dt>
              <dd className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {company.country}
              </dd>
            </div>
            {company.category && (
              <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800/50">
                <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Category
                </dt>
                <dd className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  {company.category}
                </dd>
              </div>
            )}
          </dl>

          <div className="mt-8 border-t border-zinc-200 pt-6 dark:border-zinc-700">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              About market capitalization
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Market capitalization (market cap) is the total value of a publicly listed company,
              typically calculated by multiplying the share price by the number of outstanding
              shares. {company.name} ({company.symbol}) has a market cap of {symbol}{company.marketCap}.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
