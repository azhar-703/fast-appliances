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
  sentAs?: "away" | "cannot" | "newdate" | null; // what a waiting "part" update really is
  contacts?: { at: string; text: string }[]; // calls and messages noted so far
  // Sent from the phone, waiting for the office software to collect it.
  waiting: "way" | "finish" | "part" | null;
};
export type Diary = { name: string; synced: string; today: string; visits: Visit[] };

// Why a repair could not be done. The office software has the same lists.
export const CANNOT = [
  "Not worth repairing: parts too dear or not available",
  "Not worth repairing: too worn or damaged",
  "Not safe to repair",
  "Maker does not allow this repair",
  "Commercial appliance",
  "Could not get to the appliance",
  "Risk of damage to the home",
  "Not safe to work there",
] as const;
export const NEW_DATE = ["Customer asked for another day", "I can't do this day", "Waiting for something first"] as const;
export const CONTACT = ["Called, no answer", "Left a voicemail", "Spoke to the customer", "Sent a message", "Asked for a part number", "Other"] as const;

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
