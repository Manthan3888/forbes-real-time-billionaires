"use client";

import { useMemo, useState, useEffect } from "react";
import { TopLinks } from "@/components/TopLinks";
import { FilterBar } from "@/components/FilterBar";
import { SearchBar } from "@/components/SearchBar";
import { BillionaireTable } from "@/components/BillionaireTable";
import { AddBillionaireForm } from "@/components/AddBillionaireForm";
import {
  initialBillionaires,
  getCountries,
  getIndustries,
} from "@/data/billionaires";
import type { Billionaire, FilterSort } from "@/types/billionaire";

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

function saveBillionaires(list: Billionaire[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // ignore
  }
}

export default function Home() {
  const [billionaires, setBillionaires] = useState<Billionaire[]>([]);
  const [mounted, setMounted] = useState(false);
  const [sortFilter, setSortFilter] = useState<FilterSort>("default");
  const [country, setCountry] = useState("");
  const [industry, setIndustry] = useState("");
  const [search, setSearch] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    setBillionaires(loadBillionaires());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) saveBillionaires(billionaires);
  }, [mounted, billionaires]);

  const countries = useMemo(() => getCountries(billionaires), [billionaires]);
  const industries = useMemo(() => getIndustries(billionaires), [billionaires]);

  const filtered = useMemo(() => {
    let list = [...billionaires];

    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.source.toLowerCase().includes(q) ||
          b.country.toLowerCase().includes(q) ||
          b.territory?.toLowerCase().includes(q)
      );
    }
    if (country) list = list.filter((b) => b.country === country);
    if (industry) list = list.filter((b) => b.industry === industry);

    if (sortFilter === "oldest") {
      list.sort((a, b) => (b.age ?? 0) - (a.age ?? 0));
    } else if (sortFilter === "youngest") {
      list.sort((a, b) => (a.age ?? 999) - (b.age ?? 999));
    } else if (sortFilter === "women") {
      list = list.filter((b) => b.gender === "F");
    } else {
      list.sort((a, b) => a.rank - b.rank);
    }

    return list.map((b, i) => ({ ...b, rank: i + 1 }));
  }, [billionaires, search, country, industry, sortFilter]);

  function handleAdd(raw: Omit<Billionaire, "id" | "rank">) {
    const id = String(Date.now());
    const newB: Billionaire = {
      ...raw,
      id,
      rank: billionaires.length + 1,
    };
    setBillionaires((prev) => [...prev, newB]);
  }

  const nextRank = billionaires.length + 1;

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="mx-auto max-w-6xl px-4 py-6">
        <TopLinks />

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 py-4">
          <FilterBar
            sortFilter={sortFilter}
            onSortFilter={setSortFilter}
            country={country}
            onCountry={setCountry}
            industry={industry}
            onIndustry={setIndustry}
            countries={countries}
            industries={industries}
          />
          <SearchBar value={search} onChange={setSearch} />
        </div>

        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Real-Time Billionaires</h1>
          <button
            type="button"
            onClick={() => setShowAddForm(true)}
            className="rounded border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            + Add Billionaire
          </button>
        </div>

        <BillionaireTable billionaires={filtered} />

        {showAddForm && (
          <AddBillionaireForm
            nextRank={nextRank}
            onAdd={handleAdd}
            onClose={() => setShowAddForm(false)}
          />
        )}
      </div>
    </div>
  );
}
