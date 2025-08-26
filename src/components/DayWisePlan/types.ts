export type Cost = Record<string, number | string | undefined>;

export type Activity = {
  activity: string;
  place?: string;
  icon?: string;
  cost?: Cost;
};

export type DayWisePlanPropsT = {
  actIdx: number;
  activityItem: Activity;
  destination: string;
  
};
