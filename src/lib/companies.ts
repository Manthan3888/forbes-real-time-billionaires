import type { Company, FilterState, SortField, SortOrder } from "@/types/company";
import { COMPANIES } from "@/data/companies";

export function getFilteredCompanies(filters: FilterState): Company[] {
  let list = [...COMPANIES];

  if (filters.search.trim()) {
    const q = filters.search.trim().toLowerCase();
    list = list.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.symbol.toLowerCase().includes(q) ||
        c.country.toLowerCase().includes(q)
    );
  }

  if (filters.country) {
    list = list.filter((c) => c.countryCode === filters.country);
  }

  if (filters.category && filters.category !== "All") {
    list = list.filter((c) => c.category === filters.category);
  }

  const field = filters.sortBy;
  const order = filters.sortOrder;
  const mult = order === "asc" ? 1 : -1;

  list.sort((a, b) => {
    let aVal: number | string;
    let bVal: number | string;
    switch (field) {
      case "marketCap":
        aVal = a.marketCapNum;
        bVal = b.marketCapNum;
        break;
      case "name":
        aVal = a.name;
        bVal = b.name;
        return mult * (aVal < bVal ? -1 : aVal > bVal ? 1 : 0);
      case "price":
        aVal = a.priceNum;
        bVal = b.priceNum;
        break;
      case "todayPercent":
        aVal = a.todayPercentNum;
        bVal = b.todayPercentNum;
        break;
      case "country":
        aVal = a.country;
        bVal = b.country;
        return mult * (aVal < bVal ? -1 : aVal > bVal ? 1 : 0);
      case "rank":
      default:
        aVal = a.rank;
        bVal = b.rank;
        break;
    }
    if (typeof aVal === "number" && typeof bVal === "number") {
      return mult * (aVal - bVal);
    }
    return 0;
  });

  return list;
}

export function getCompanyBySlug(slug: string): Company | undefined {
  return COMPANIES.find((c) => c.slug === slug);
}

export function getTotalMarketCap(companies: Company[]): string {
  const total = companies.reduce((sum, c) => sum + c.marketCapNum, 0);
  return `${total.toFixed(3)} T`;
}
