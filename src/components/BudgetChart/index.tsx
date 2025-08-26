import React from 'react';
import { Doughnut } from 'react-chartjs-2';

type BudgetChartT = {
  budgetChartData: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor: string[];
      borderColor: string[];
      borderWidth: number;
    }[];
  } | null;
};

const BudgetChart = ({ budgetChartData }: BudgetChartT) => {
  return (
    <div className="w-full max-w-[500px] md:max-w-[400px]">
      <div className="font-semibold mb-3">Budget Summary</div>
      {budgetChartData ? (
        <div className="relative w-full" style={{ minHeight: '200px' }}>
          <Doughnut
            data={budgetChartData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  position: 'bottom' as const,
                  labels: {
                    padding: 10,
                    usePointStyle: true,
                    font: {
                      size: 11,
                    },
                  },
                },
                tooltip: {
                  callbacks: {
                    label: function (context) {
                      const label = context.label || '';
                      const value = context.parsed;
                      const total = context.dataset.data.reduce(
                        (a: number, b: number) => a + b,
                        0
                      );
                      const percentage = ((value / total) * 100).toFixed(1);
                      return `${label}: ₹${value} (${percentage}%)`;
                    },
                  },
                },
              },
            }}
          />
        </div>
      ) : (
        <div className="text-gray-500 text-center py-8">
          No budget data available
        </div>
      )}
    </div>
  );
};

export default BudgetChart;
