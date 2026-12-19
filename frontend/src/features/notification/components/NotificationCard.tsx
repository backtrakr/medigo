import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Bell,
  CalendarDays,
  Check,
  Clock,
  CreditCard,
  Star,
  Trash2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type {
  NotificationCategory,
  NotificationResponse,
} from "../types/notification.types";
import Spinner from "../../../shared/components/ui/Spinner";
import { appointmentDetailPath } from "../../../routes/routePaths";
import { useAuth } from "../../../shared/hooks/useAuth";

const CATEGORY_ICONS: Record<NotificationCategory, LucideIcon> = {
  APPOINTMENT: CalendarDays,
  PAYMENT: CreditCard,
  FEEDBACK: Star,
  SYSTEM: Bell,
};

function formatRelativeTime(isoString: string): string {
  const diff = Date.now() - new Date(isoString).getTime();
  const minutes = Math.floor(diff / 60_000);
  const hours = Math.floor(diff / 3_600_000);
  const days = Math.floor(diff / 86_400_000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return new Date(isoString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

interface NotificationCardProps {
  notification: NotificationResponse;
  onMarkRead: (id: string) => void;
  onDelete: (id: string) => void;
  isMarkingRead: boolean;
  isDeleting: boolean;
}

export const NotificationCard: React.FC<NotificationCardProps> = ({
  notification,
  onMarkRead,
  onDelete,
  isMarkingRead,
  isDeleting,
}) => {
  const navigate = useNavigate();
  const { isPatient } = useAuth();
  const CategoryIcon = CATEGORY_ICONS[notification.category] ?? Bell;

  const handleCardClick = () => {
    if (!notification.isRead) {
      onMarkRead(notification.id);
    }
    if (isPatient && notification.referenceId) {
      navigate(appointmentDetailPath(notification.referenceId));
    }
  };

  return (
    <div
      className={[
        "flex flex-col gap-3 rounded-lg border p-4 transition-colors sm:flex-row sm:items-start",
        notification.isRead
          ? "border-gray-200 bg-white hover:border-gray-300"
          : "border-blue-200 bg-blue-50 hover:border-blue-300",
      ].join(" ")}
    >
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <div
          className={[
            "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border",
            notification.isRead
              ? "border-gray-200 bg-gray-50 text-gray-700"
              : "border-blue-100 bg-white text-blue-700",
          ].join(" ")}
          aria-hidden="true"
        >
          <CategoryIcon size={18} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold leading-snug text-gray-900">
              {notification.title}
            </p>
            {!notification.isRead && (
              <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-800">
                Unread
              </span>
            )}
          </div>
          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-gray-700">
            {notification.body}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1.5 text-xs text-gray-700">
              <Clock size={14} aria-hidden="true" />
              {formatRelativeTime(notification.createdAt)}
            </span>
            {isPatient && notification.referenceId && (
              <button
                type="button"
                onClick={handleCardClick}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-blue-700 transition-colors hover:bg-gray-50 hover:text-blue-800"
              >
                View details <ArrowRight size={14} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-shrink-0 items-center gap-2 self-end sm:self-start">
        {!notification.isRead && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onMarkRead(notification.id);
            }}
            disabled={isMarkingRead}
            title="Mark as read"
            aria-label={`Mark ${notification.title} as read`}
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-700 transition-colors hover:bg-gray-50 hover:text-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isMarkingRead ? (
              <Spinner size="sm" />
            ) : (
              <Check size={16} aria-hidden="true" />
            )}
          </button>
        )}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(notification.id);
          }}
          disabled={isDeleting}
          title="Delete"
          aria-label={`Delete ${notification.title}`}
          className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-700 transition-colors hover:bg-gray-50 hover:text-red-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isDeleting ? (
            <Spinner size="sm" />
          ) : (
            <Trash2 size={16} aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
};
