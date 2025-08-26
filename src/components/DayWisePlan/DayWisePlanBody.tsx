import React from 'react';
import { Activity } from './types';

type DayWisePlanBodyProps = {
  activityItem: Activity;
};

const DayWisePlanBody = ({ activityItem }: DayWisePlanBodyProps) => {
  return (
    <div>
      {(() => {
        const cost = activityItem.cost ?? {};
        const entries = Object.keys(cost).map(key => ({
          key,
          value: cost[key],
          displayKey: key
            .split('_')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' '),
        }));
        const toNumber = (val: number | string | undefined): number => {
          if (typeof val === 'number') return isFinite(val) ? val : 0;
          if (typeof val === 'string') {
            const n = Number(val);
            return Number.isFinite(n) ? n : 0;
          }
          return 0;
        };
        const total = entries.reduce(
          (sum, { value }) => sum + toNumber(value),
          0
        );
        return (
          <div className="flex-col justify-between lg:flex lg:flex-row">
            <div>
              {entries.map(({ key, value, displayKey }, index) => (
                <div className="text-xs text-slate-600" key={index}>
                  {displayKey} : ₹{value}
                </div>
              ))}
            </div>
            {entries.length > 0 && (
              <div className="text-xs text-slate-700 font-medium mt-1">
                Total: ₹{total}
              </div>
            )}
          </div>
        );
      })()}
    </div>
  );
};

export default DayWisePlanBody;
