"use client";

import { useState } from "react";
import type { Billionaire } from "@/types/billionaire";

interface AddBillionaireFormProps {
  readonly onAdd: (b: Omit<Billionaire, "id" | "rank">) => void;
  readonly nextRank: number;
  readonly onClose: () => void;
}

export function AddBillionaireForm({ onAdd, nextRank, onClose }: AddBillionaireFormProps) {
  const [name, setName] = useState("");
  const [netWorth, setNetWorth] = useState("");
  const [age, setAge] = useState("");
  const [country, setCountry] = useState("");
  const [source, setSource] = useState("");
  const [industry, setIndustry] = useState("");
  const [gender, setGender] = useState<"M" | "F">("M");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim()) return;
    const nw = Number.parseFloat(netWorth);
    if (Number.isNaN(nw) || nw <= 0) return;
    onAdd({
      rank: nextRank,
      name: name.trim(),
      netWorth: nw,
      age: age.trim() ? Number.parseInt(age, 10) || null : null,
      country: country.trim() || "Unknown",
      source: source.trim() || "—",
      industry: industry.trim() || "Diversified",
      gender,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Add Billionaire</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-gray-500 hover:bg-gray-100 hover:text-black"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="add-name" className="mb-1 block text-sm font-medium text-gray-700">Name *</label>
            <input
              id="add-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="add-networth" className="mb-1 block text-sm font-medium text-gray-700">Net Worth (Billion $) *</label>
              <input
                id="add-networth"
                type="number"
                step="0.1"
                min="1"
                value={netWorth}
                onChange={(e) => setNetWorth(e.target.value)}
                className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
                required
              />
            </div>
            <div>
              <label htmlFor="add-age" className="mb-1 block text-sm font-medium text-gray-700">Age</label>
              <input
                id="add-age"
                type="number"
                min="1"
                max="120"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label htmlFor="add-country" className="mb-1 block text-sm font-medium text-gray-700">Country/Territory</label>
            <input
              id="add-country"
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
              placeholder="e.g. United States"
            />
          </div>
          <div>
            <label htmlFor="add-source" className="mb-1 block text-sm font-medium text-gray-700">Source</label>
            <input
              id="add-source"
              type="text"
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
              placeholder="e.g. Amazon"
            />
          </div>
          <div>
            <label htmlFor="add-industry" className="mb-1 block text-sm font-medium text-gray-700">Industry</label>
            <input
              id="add-industry"
              type="text"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
              placeholder="e.g. Technology"
            />
          </div>
          <div>
            <label htmlFor="add-gender" className="mb-1 block text-sm font-medium text-gray-700">Gender</label>
            <select
              id="add-gender"
              value={gender}
              onChange={(e) => setGender(e.target.value as "M" | "F")}
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="M">Male</option>
              <option value="F">Female</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-800"
            >
              Add Billionaire
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
