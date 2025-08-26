export type Cost = Record<string, number | string | undefined>;

export type Activity = {
  activity: string;
  place?: string;
  icon?: string;
  cost?: Cost;
};

export type DayPlan = {
  day: number;
  theme: string;
  activities?: Activity[];
};

export type BudgetSummary = {
  accommodation: number;
  transport: number;
  food: number;
  entry_fees: number;
  shopping: number;
  other: number;
  contingency: number;
};

export type Plan = {
  title?: string;
  description?: string;
  currency?: string;
  total_budget: number;
  travel_tips?: string[];
  daily_itinerary: DayPlan[];
  budget_summary?: BudgetSummary;
  note: string;
} | null;
