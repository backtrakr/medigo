import React from "react";
import { CheckCheck, Trash2 } from "lucide-react";
import Spinner from "../../../shared/components/ui/Spinner";

interface NotificationHeaderProps {
  totalElements: number;
  hasUnread: boolean;
  hasNotifications: boolean;
  isMarkingAll: boolean;
  isDeletingAll: boolean;
  onMarkAllRead: () => void;
  onDeleteAll: () => void;
}

export const NotificationHeader: React.FC<NotificationHeaderProps> = ({
  totalElements,
  hasUnread,
  hasNotifications,
  isMarkingAll,
  isDeletingAll,
  onMarkAllRead,
  onDeleteAll,
}) => {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Notifications</h1>
        <p className="mt-1 text-sm text-gray-700">
          {totalElements > 0
            ? `${totalElements} notification${totalElements !== 1 ? "s" : ""}`
            : "No notifications yet"}
        </p>
      </div>

      {/* Bulk actions */}
      {hasNotifications && (
        <div className="flex flex-wrap items-center gap-2">
          {hasUnread && (
            <button
              type="button"
              onClick={onMarkAllRead}
              disabled={isMarkingAll}
              className="flex min-h-10 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isMarkingAll ? <Spinner size="sm" /> : <CheckCheck size={13} />}
              Mark all read
            </button>
          )}
          <button
            type="button"
            onClick={onDeleteAll}
            disabled={isDeletingAll}
            className="flex min-h-10 items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-2 text-sm font-medium text-red-800 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isDeletingAll ? <Spinner size="sm" /> : <Trash2 size={13} />}
            Clear all
          </button>
        </div>
      )}
    </div>
  );
};
