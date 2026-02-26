import Link from "next/link";

export default function CompanyNotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-zinc-50 px-4 dark:bg-zinc-950">
      <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
        Company not found
      </h1>
      <Link
        href="/market-cap"
        className="text-emerald-600 hover:underline dark:text-emerald-400"
      >
        ← Back to all companies
      </Link>
    </div>
  );
}
