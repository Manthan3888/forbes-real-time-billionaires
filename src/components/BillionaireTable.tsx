"use client";

import Link from "next/link";
import type { Billionaire } from "@/types/billionaire";

interface BillionaireTableProps {
  billionaires: Billionaire[];
}

function formatNetWorth(billions: number) {
  return `$${billions.toFixed(1)} B`;
}

function ChangeIndicator({ change }: { change?: "up" | "down" | "unchanged" | "new" | "returnee" }) {
  if (!change) return null;
  if (change === "up") return <span className="text-green-600 text-xs" title="Up">▲</span>;
  if (change === "down") return <span className="text-red-600 text-xs" title="Down">▼</span>;
  if (change === "new") return <span className="text-blue-600 text-xs" title="New">NEW</span>;
  if (change === "returnee") return <span className="text-gray-500 text-xs" title="Returnee">↩</span>;
  return <span className="text-gray-400 text-xs">—</span>;
}

export function BillionaireTable({ billionaires }: BillionaireTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[800px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50/80 text-left text-gray-600">
            <th className="py-3 px-3 font-medium w-14">#</th>
            <th className="py-3 px-3 font-medium">Name</th>
            <th className="py-3 px-3 font-medium">Net Worth</th>
            <th className="py-3 px-3 font-medium w-16">Age</th>
            <th className="py-3 px-3 font-medium">Country/Territory</th>
            <th className="py-3 px-3 font-medium">Source</th>
            <th className="py-3 px-3 font-medium">Industry</th>
          </tr>
        </thead>
        <tbody>
          {billionaires.map((b) => (
            <tr key={b.id} className="border-b border-gray-100 hover:bg-gray-50/50">
              <td className="py-3 px-3 text-gray-500">{b.rank}</td>
              <td className="py-3 px-3">
                <Link
                  href={`/billionaire/${b.id}`}
                  className="font-medium text-blue-700 hover:underline"
                >
                  {b.name}
                </Link>
                <ChangeIndicator change={b.realTimeChange} />
              </td>
              <td className="py-3 px-3 font-medium">{formatNetWorth(b.netWorth)}</td>
              <td className="py-3 px-3 text-gray-600">{b.age ?? "—"}</td>
              <td className="py-3 px-3 text-gray-600">{b.country}</td>
              <td className="py-3 px-3 text-gray-600">{b.source}</td>
              <td className="py-3 px-3 text-gray-600">{b.industry}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
