export type Visit = {
  ref: string;
  name: string;
  phone: string;
  address: string;
  postcode: string;
  appliance: string;
  model: string;
  fault: string;
  price: number | null;
  balance: number | null;
  visit_date: string;
  visit_time: string;
  // Who the job is for: "Private" or a company's name. Empty until the office chooses.
  client?: string;
  part: string;
  part_here: boolean;
  notes: string;
  on_way: boolean;
  arrived?: boolean;
  away?: boolean; // the report that is waiting says nobody was at home
  // Sent from the phone, waiting for the office software to collect it.
  waiting: "way" | "finish" | "part" | null;
};
export type Diary = { name: string; synced: string; today: string; visits: Visit[] };

// The general inspection. The office software has the same list.
export const INSPECTION = {
  casing: "Outside and casing",
  door: "Door, seal and hinges",
  controls: "Controls and display",
  hoses: "Hoses and water connections",
  leaks: "Leaks",
  filters: "Filters and vents",
  noise: "Noise and vibration",
  fitting: "Level and safely fitted",
} as const;
