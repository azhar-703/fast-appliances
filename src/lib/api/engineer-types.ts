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
  // Sent from the phone, waiting for the office software to collect it.
  waiting: "way" | "finish" | "part" | null;
};
export type Diary = { name: string; synced: string; today: string; visits: Visit[] };
