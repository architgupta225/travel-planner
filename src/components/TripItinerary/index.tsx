'use client';
import {
  Calendar,
  Dot,
  Sparkle,
  Sparkles,
  Wallet,
  Database,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import DayWisePlan from '../DayWisePlan';
import BudgetChart from '../BudgetChart';

type Cost = Record<string, number | string | undefined>;

type Activity = {
  activity: string;
  place?: string;
  icon?: string;
  cost?: Cost;
};

type DayPlan = {
  day: number;
  theme: string;
  activities?: Activity[];
};

type BudgetSummary = {
  accommodation: number;
  transport: number;
  food: number;
  entry_fees: number;
  shopping: number;
  other: number;
  contingency: number;
};

type Plan = {
  title?: string;
  description?: string;
  currency?: string;
  total_budget: number;
  travel_tips?: string[];
  daily_itinerary: DayPlan[];
  budget_summary?: BudgetSummary;
  note: string;
};

type TripDetails = {
  destination: string;
  dates: string;
  budget?: string | number;
  totalDays: number;
  plan: Plan;
  isCached?: boolean;
  cachedAt?: string;
};

// Move Chart.js registration to client-side only
const TripItinerary = ({ tripDetails }: { tripDetails: TripDetails }) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Register Chart.js only on client side
    const registerChartJS = async () => {
      const ChartJS = await import('chart.js');
      ChartJS.Chart.register(
        ChartJS.ArcElement,
        ChartJS.Tooltip,
        ChartJS.Legend
      );
      setIsClient(true);
    };

    registerChartJS();
  }, []);

  console.log('🚀 ~ TripItinerary ~ tripDetails:', tripDetails);

  // Create budget chart data from the actual budget summary
  const createBudgetChartData = (budgetSummary: BudgetSummary) => {
    const labels = Object.keys(budgetSummary).map(
      key => key.charAt(0).toUpperCase() + key.slice(1).replace('_', ' ')
    );

    const data = Object.values(budgetSummary);

    const backgroundColor = [
      'rgba(255, 99, 132, 0.8)', // Red - Accommodation
      'rgba(54, 162, 235, 0.8)', // Blue - Transport
      'rgba(255, 206, 86, 0.8)', // Yellow - Food
      'rgba(75, 192, 192, 0.8)', // Green - Entry Fees
      'rgba(153, 102, 255, 0.8)', // Purple - Shopping
      'rgba(255, 159, 64, 0.8)', // Orange - Other
      'rgba(255, 99, 71, 0.8)', // Tomato - Contingency
    ];

    const borderColor = [
      'rgba(255, 99, 132, 1)',
      'rgba(54, 162, 235, 1)',
      'rgba(255, 206, 86, 1)',
      'rgba(75, 192, 192, 1)',
      'rgba(153, 102, 255, 1)',
      'rgba(255, 159, 64, 1)',
      'rgba(255, 99, 71, 1)',
    ];

    return {
      labels,
      datasets: [
        {
          label: 'Budget (₹)',
          data,
          backgroundColor,
          borderColor,
          borderWidth: 2,
        },
      ],
    };
  };

  const budgetChartData = tripDetails.plan.budget_summary
    ? createBudgetChartData(tripDetails.plan.budget_summary)
    : null;

  return (
    <div className="py-3 mx-1 md:mx-3">
      <div className="bg-white rounded-lg p-4 flex-col justify-between items-center md:flex md:flex-row">
        <div className="text-2xl font-bold">
          {tripDetails.destination} {tripDetails.totalDays}-day Itinerary
        </div>
        <div className="flex gap-2">
          <div className="flex gap-1 p-2 items-center bg-blue-100 text-blue-800 rounded-2xl text-sm">
            <Calendar size={12} />
            {tripDetails.dates}
          </div>
          <div className="flex gap-1 p-2 items-center bg-blue-100 text-blue-800 rounded-2xl text-sm">
            <Wallet size={12} />₹{tripDetails.budget}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-2">
        <div className="w-full lg:col-span-2">
          {tripDetails.plan.daily_itinerary.map(
            (item: DayPlan, index: number) => (
              <div className="bg-white p-4 mt-3 rounded-lg" key={index}>
                <div className="font-semibold flex">
                  Day {item.day} <Dot /> {item.theme}
                </div>
                <div className="mt-2 flex flex-col gap-2 w-full ">
                  {item.activities?.map(
                    (activityItem: Activity, actIdx: number) => (
                      <DayWisePlan
                        actIdx={actIdx}
                        activityItem={activityItem}
                        destination={tripDetails.destination}
                        key={actIdx}
                      />
                    )
                  )}
                </div>
              </div>
            )
          )}
        </div>
        <div className="w-full lg:col-span-1">
          <div className="bg-white p-4 mt-3 rounded-lg h-min">
            <div className="font-semibold text-lg ">Smart Suggestions</div>
            <ul className="mx-4">
              {tripDetails.plan.travel_tips?.map(
                (tip: string, index: number) => (
                  <div key={index} className="flex gap-2 items-center">
                    <Sparkles size={12} />
                    <li className="text-sm my-2">{tip}</li>
                  </div>
                )
              )}
            </ul>
          </div>

          <div className="bg-white p-4 mt-3 rounded-lg  h-min">
            {isClient && <BudgetChart budgetChartData={budgetChartData} />}
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg my-2 p-2">
        <div className="font-semibold text-sm">Note:</div>
        <div className="text-xs">{tripDetails.plan.note}</div>
      </div>
    </div>
  );
};

export default TripItinerary;
