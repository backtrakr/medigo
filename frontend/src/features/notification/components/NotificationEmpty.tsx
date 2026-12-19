import React from "react";
import { Bell, BellOff } from "lucide-react";
import type { FilterTab } from "./NotificationTabs";

interface NotificationEmptyProps {
  activeTab: FilterTab;
}

export const NotificationEmpty: React.FC<NotificationEmptyProps> = ({
  activeTab,
}) => {
  return (
    <div className="flex flex-col items-center gap-4 rounded-lg border border-gray-200 bg-white py-16">
      <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-gray-100 text-gray-700">
        {activeTab === "unread" ? (
          <BellOff size={24} />
        ) : (
          <Bell size={24} />
        )}
      </div>
      <p className="text-sm font-medium text-gray-900">
        {activeTab === "unread"
          ? "No unread notifications"
          : activeTab === "read"
            ? "No read notifications"
            : "No notifications yet"}
      </p>
      <p className="max-w-xs text-center text-sm text-gray-700">
        {activeTab === "all"
          ? "Notifications about your appointments and activity will appear here."
          : 'Switch to "All" to see all your notifications.'}
      </p>
    </div>
  );
};
