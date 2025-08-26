import React from 'react';
import * as Lucide from 'lucide-react';
import type { LucideProps } from 'lucide-react';
import DayWisePlanHead from './DayWisePlanHead';
import DayWisePlanBody from './DayWisePlanBody';
import { DayWisePlanPropsT } from './types';

const DayWisePlan = ({
  actIdx,
  activityItem,
  destination,
}: DayWisePlanPropsT) => {
  const toPascalCase = (str: string) =>
    str
      .replace(/[-_]+/g, ' ') // replace - and _ with space
      .replace(
        /\s+(.)(\w*)/g,
        (_, firstChar, rest) => firstChar.toUpperCase() + rest.toLowerCase()
      ) // capitalize words
      .replace(/^\w/, c => c.toUpperCase()); // capitalize first letter

  const LucideIcon = ({
    name,
    size = 14,
    className,
  }: {
    name?: string;
    size?: number;
    className?: string;
  }) => {
    if (!name) return null;

    const normalizedName = toPascalCase(name);
    const IconComponent = (
      Lucide as unknown as Record<string, React.ComponentType<LucideProps>>
    )[normalizedName];

    if (!IconComponent) return null;

    return <IconComponent size={size} className={className} />;
  };

  return (
    <div
      key={actIdx}
      className="flex items-start gap-2 w-full border border-gray-200 rounded-lg p-2 "
    >
      <LucideIcon
        name={activityItem.icon}
        size={14}
        className="mt-0.5 text-slate-600"
      />
      <div className="flex-1 min-w-0">
        <DayWisePlanHead
          activityItem={activityItem}
          destination={destination}
        />
        <DayWisePlanBody activityItem={activityItem} />
      </div>
    </div>
  );
};

export default DayWisePlan;
