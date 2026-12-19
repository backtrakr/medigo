import React from "react";

export type FilterTab = "all" | "unread" | "read";

interface NotificationTabsProps {
  activeTab: FilterTab;
  onTabChange: (tab: FilterTab) => void;
}

const TABS: { key: FilterTab; label: string }[] = [
  { key: "all", label: "All" },
  { key: "unread", label: "Unread" },
  { key: "read", label: "Read" },
];

export const NotificationTabs: React.FC<NotificationTabsProps> = ({
  activeTab,
  onTabChange,
}) => {
  return (
    <div
      role="group"
      aria-label="Filter notifications"
      className="inline-flex max-w-full gap-1 rounded-lg border border-gray-200 bg-white p-1"
    >
      {TABS.map((t) => (
        <button
          key={t.key}
          type="button"
          aria-pressed={activeTab === t.key}
          onClick={() => onTabChange(t.key)}
          className={[
            "min-h-10 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
            activeTab === t.key
              ? "bg-blue-700 text-white"
              : "text-gray-700 hover:bg-gray-50 hover:text-gray-900",
          ].join(" ")}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
};
