import React from 'react';
import { Activity } from './types';
import { ArrowUpRight } from 'lucide-react';

type DayWisePlanHeadProps = {
  activityItem: Activity;
  destination: string;
};

const DayWisePlanHead = ({
  activityItem,
  destination,
}: DayWisePlanHeadProps) => {
  const url =
    'https://www.google.com/maps?q=' +
    activityItem.place?.replace(' ', '+') +
    '+' +
    `${destination}`;
  return (
    <div className="flex-col items-baseline justify-between gap-2 w-full lg:flex-row lg:flex">
      <div className="text-sm font-semibold truncate">
        {activityItem.activity}
      </div>
      {activityItem.place && (
        <a
          href={url}
          target="_blank"
          className="flex gap-1 text-xs text-blue-500 shrink-0 hover:underline "
        >
          {activityItem.place}
          <ArrowUpRight size={12} />
        </a>
      )}
    </div>
  );
};

export default DayWisePlanHead;
