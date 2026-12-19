import React from "react";

export interface StatItem {
  label: string;
  value: string | null | undefined;
  icon?: React.ReactNode;
}

interface QuickStatsProps {
  stats: StatItem[];
}

const QuickStats: React.FC<QuickStatsProps> = ({ stats }) => (
  <div className="grid grid-cols-1 gap-0 divide-y divide-gray-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
    {stats.map((stat) => (
      <div
        key={stat.label}
        className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0 sm:flex-col sm:items-start sm:px-5 sm:first:pl-0 sm:last:pr-0 sm:py-1"
      >
        <div className="flex items-center gap-1.5">
          {stat.icon && <span className="text-blue-700">{stat.icon}</span>}
          <p className="text-xs font-medium text-gray-600">{stat.label}</p>
        </div>
        <p className="truncate text-sm font-semibold tabular-nums text-gray-900">
          {stat.value || "—"}
        </p>
      </div>
    ))}
  </div>
);

export default QuickStats;
