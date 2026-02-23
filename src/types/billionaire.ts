export interface Billionaire {
  id: string;
  rank: number;
  name: string;
  netWorth: number; // in billions
  age: number | null;
  country: string;
  territory?: string;
  source: string;
  industry: string;
  gender?: "M" | "F";
  imageUrl?: string;
  bio?: string;
  realTimeChange?: "up" | "down" | "unchanged" | "new" | "returnee";
}

export type FilterSort = "default" | "oldest" | "youngest" | "women";
