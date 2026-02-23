"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { initialBillionaires } from "@/data/billionaires";
import type { Billionaire } from "@/types/billionaire";

const STORAGE_KEY = "forbes-billionaires";

function loadBillionaires(): Billionaire[] {
  if (typeof window === "undefined") return initialBillionaires;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Billionaire[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore
  }
  return initialBillionaires;
}

function formatNetWorth(billions: number) {
  return `$${billions.toFixed(1)} Billion`;
}

export function BillionaireDetail({ id }: Readonly<{ id: string }>) {
  const [billionaire, setBillionaire] = useState<Billionaire | null>(() => {
    const list = loadBillionaires();
    return list.find((b) => b.id === id) ?? null;
  });

  useEffect(() => {
    const list = loadBillionaires();
    setBillionaire(list.find((b) => b.id === id) ?? null);
  }, [id]);

  if (!billionaire) {
    return (
      <div className="min-h-screen bg-white text-gray-900">
        <div className="mx-auto max-w-4xl px-4 py-8">
          <p className="text-gray-600">Billionaire not found.</p>
          <Link href="/" className="mt-4 inline-block text-blue-700 hover:underline">
            ← Back to list
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="mx-auto max-w-4xl px-4 py-8">
        <div className="mb-6 flex items-center gap-4 text-sm text-gray-600">
          <Link href="/" className="text-blue-700 hover:underline">
            ← Real-Time Billionaires
          </Link>
        </div>

        <header className="border-b border-gray-200 pb-6">
          <h1 className="text-3xl font-semibold tracking-tight">
            {billionaire.name}
          </h1>
          <p className="mt-1 text-xl text-gray-600">
            Net Worth: {formatNetWorth(billionaire.netWorth)}
          </p>
          <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-500">
            <span>Rank #{billionaire.rank}</span>
            {billionaire.age != null && <span>Age {billionaire.age}</span>}
            <span>{billionaire.country}</span>
            <span>{billionaire.industry}</span>
          </div>
        </header>

        <section className="mt-6">
          <h2 className="text-sm font-medium uppercase tracking-wide text-gray-500">
            Source of Wealth
          </h2>
          <p className="mt-1 text-lg">{billionaire.source}</p>
        </section>

        {billionaire.bio && (
          <section className="mt-6">
            <h2 className="text-sm font-medium uppercase tracking-wide text-gray-500">
              About
            </h2>
            <p className="mt-1 leading-relaxed text-gray-700">{billionaire.bio}</p>
          </section>
        )}

        <section className="mt-8 rounded-lg border border-gray-200 bg-gray-50/50 p-4">
          <h2 className="text-sm font-medium uppercase tracking-wide text-gray-500">
            Key facts
          </h2>
          <dl className="mt-3 grid gap-2 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-gray-500">Net Worth</dt>
              <dd className="font-medium">{formatNetWorth(billionaire.netWorth)}</dd>
            </div>
            <div>
              <dt className="text-xs text-gray-500">Country/Territory</dt>
              <dd>{billionaire.country}</dd>
            </div>
            <div>
              <dt className="text-xs text-gray-500">Industry</dt>
              <dd>{billionaire.industry}</dd>
            </div>
            <div>
              <dt className="text-xs text-gray-500">Source</dt>
              <dd>{billionaire.source}</dd>
            </div>
            {billionaire.age != null && (
              <div>
                <dt className="text-xs text-gray-500">Age</dt>
                <dd>{billionaire.age}</dd>
              </div>
            )}
          </dl>
        </section>

        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-blue-700 hover:underline"
          >
            ← Back to list
          </Link>
        </div>
      </div>
    </div>
  );
}
