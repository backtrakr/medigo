import React, { useState } from "react";
import { AlertTriangle, ChevronLeft, ChevronRight } from "lucide-react";
import { NotificationCard } from "../components/NotificationCard";
import {
  NotificationTabs,
  type FilterTab,
} from "../components/NotificationTabs";
import { NotificationEmpty } from "../components/NotificationEmpty";
import { NotificationHeader } from "../components/NotificationHeader";
import {
  useNotifications,
  useMarkAsRead,
  useMarkAllAsRead,
  useDeleteNotification,
  useDeleteAllNotifications,
} from "../hooks/useNotifications";
import Spinner from "../../../shared/components/ui/Spinner";
import { AppError } from "../../../shared/utils/errorParser";
import { toast } from "sonner";

const TAB_TO_IS_READ: Record<FilterTab, boolean | undefined> = {
  all: undefined,
  unread: false,
  read: true,
};

const NotificationsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [page, setPage] = useState(0);
  const [showDeleteAllDialog, setShowDeleteAllDialog] = useState(false);
  const PAGE_SIZE = 15;

  const [actingOnId, setActingOnId] = useState<string | null>(null);

  const { data, isLoading, isError, refetch } = useNotifications(
    page,
    PAGE_SIZE,
    TAB_TO_IS_READ[activeTab],
  );
  const { mutate: markAsRead } = useMarkAsRead();
  const { mutate: markAllAsRead, isPending: isMarkingAll } = useMarkAllAsRead();
  const { mutate: deleteNotification } = useDeleteNotification();
  const { mutate: deleteAll, isPending: isDeletingAll } =
    useDeleteAllNotifications();

  const notifications = data?.data?.content ?? [];
  const pageInfo = data?.data?.page;
  const totalPages = pageInfo?.totalPages ?? 0;
  const totalElements = pageInfo?.totalElements ?? 0;
  const hasUnread = notifications.some((n) => !n.isRead);

  const handleMarkRead = (id: string) => {
    setActingOnId(id);
    markAsRead(id, {
      onSuccess: () => {
        toast.success("Marked as read");
        setActingOnId(null);
      },
      onError: (err: AppError) => {
        toast.error(err.message);
        setActingOnId(null);
      },
    });
  };

  const handleDelete = (id: string) => {
    setActingOnId(id);
    deleteNotification(id, {
      onSuccess: () => {
        toast.success("Notification deleted");
        setActingOnId(null);
      },
      onError: (err: AppError) => {
        toast.error(err.message);
        setActingOnId(null);
      },
    });
  };

  const handleMarkAllRead = () => {
    markAllAsRead(undefined, {
      onSuccess: () => toast.success("All notifications marked as read"),
      onError: (err: AppError) => toast.error(err.message),
    });
  };

  const handleDeleteAll = () => {
    setShowDeleteAllDialog(true);
  };

  const handleDeleteAllConfirm = () => {
    deleteAll(undefined, {
      onSuccess: () => {
        toast.success("All notifications deleted");
        setShowDeleteAllDialog(false);
      },
      onError: (err: AppError) => {
        toast.error(err.message);
        setShowDeleteAllDialog(false);
      },
    });
  };

  const handleTabChange = (tab: FilterTab) => {
    setActiveTab(tab);
    setPage(0);
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header with bulk actions */}
      <NotificationHeader
        totalElements={totalElements}
        hasUnread={hasUnread}
        hasNotifications={notifications.length > 0}
        isMarkingAll={isMarkingAll}
        isDeletingAll={isDeletingAll}
        onMarkAllRead={handleMarkAllRead}
        onDeleteAll={handleDeleteAll}
      />

      {/* Filter tabs */}
      <NotificationTabs activeTab={activeTab} onTabChange={handleTabChange} />

      {/* Content */}
      {isLoading ? (
        <div
          role="status"
          className="flex items-center justify-center gap-3 rounded-lg border border-gray-200 bg-white py-16 text-sm text-gray-700"
        >
          <Spinner size="lg" />
          Loading notifications...
        </div>
      ) : isError && !data ? (
        <div
          role="alert"
          className="flex flex-col items-center gap-3 rounded-lg border border-red-200 bg-white px-5 py-12 text-center"
        >
          <p className="text-sm text-red-800">
            Could not load notifications.
          </p>
          <button
            type="button"
            onClick={() => {
              void refetch();
            }}
            className="min-h-11 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            Retry
          </button>
        </div>
      ) : notifications.length === 0 ? (
        <NotificationEmpty activeTab={activeTab} />
      ) : (
        <div className="space-y-3">
          {notifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              onMarkRead={handleMarkRead}
              onDelete={handleDelete}
              isMarkingRead={actingOnId === notification.id}
              isDeleting={actingOnId === notification.id}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-700">
            Page <span className="font-medium text-gray-900">{page + 1}</span>{" "}
            of <span className="font-medium text-gray-900">{totalPages}</span>
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="flex min-h-11 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ChevronLeft size={16} aria-hidden="true" /> Prev
            </button>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page >= totalPages - 1}
              className="flex min-h-11 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {showDeleteAllDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="clear-notifications-title"
            aria-describedby="clear-notifications-description"
            className="w-full max-w-md rounded-lg border border-gray-200 bg-white shadow-xl"
          >
            <div className="flex items-start gap-3 px-5 pb-3 pt-5 sm:px-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-700">
                <AlertTriangle size={18} aria-hidden="true" />
              </div>
              <div>
                <h3
                  id="clear-notifications-title"
                  className="text-base font-semibold text-gray-900"
                >
                  Clear All Notifications?
                </h3>
                <p
                  id="clear-notifications-description"
                  className="mt-1 text-sm text-gray-700"
                >
                  This action cannot be undone.
                </p>
              </div>
            </div>

            <div className="flex flex-col-reverse gap-2 border-t border-gray-100 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
              <button
                type="button"
                onClick={() => setShowDeleteAllDialog(false)}
                disabled={isDeletingAll}
                className="min-h-11 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                No, Keep Them
              </button>
              <button
                type="button"
                onClick={handleDeleteAllConfirm}
                disabled={isDeletingAll}
                className="min-h-11 rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Yes, Clear All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationsPage;
