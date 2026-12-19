import React, { useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import Spinner from "../../../../shared/components/ui/Spinner";
import { AppError } from "../../../../shared/utils/errorParser";
import {
  useCancelAppointment,
  useDoctorAppointmentHistory,
  useMarkAppointmentComplete,
  useMarkNoShow,
} from "../../hooks/useDoctorAppointments";
import TodayCard from "./TodayCard";

type HistoryFilter = "all" | "completed" | "cancelled" | "no_show";

const STATUS_FILTER_MAP: Record<HistoryFilter, string[]> = {
  all: ["CONFIRMED", "COMPLETED", "CANCELLED", "NO_SHOW", "PENDING_PAYMENT"],
  completed: ["COMPLETED"],
  cancelled: ["CANCELLED"],
  no_show: ["NO_SHOW"],
};

const HISTORY_TABS: { key: HistoryFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "completed", label: "Completed" },
  { key: "cancelled", label: "Cancelled" },
  { key: "no_show", label: "No Show" },
];

const HistoryTab: React.FC = () => {
  const [filter, setFilter] = useState<HistoryFilter>("all");
  const [page, setPage] = useState(0);
  const PAGE_SIZE = 10;

  const { data, isLoading, isError, refetch } = useDoctorAppointmentHistory(
    page,
    PAGE_SIZE,
  );
  const { mutate: markComplete, isPending: isCompleting } =
    useMarkAppointmentComplete();
  const { mutate: markNoShow, isPending: isNoShow } = useMarkNoShow();
  const { mutate: cancelAppt, isPending: isCancelling } =
    useCancelAppointment();
  const [actingId, setActingId] = useState<string | null>(null);

  const all = data?.data?.content ?? [];
  const isPending = isCompleting || isNoShow || isCancelling;

  const handleComplete = (id: string) => {
    setActingId(id);
    markComplete(id, {
      onSuccess: () => {
        toast.success("Marked as completed");
        setActingId(null);
      },
      onError: (err: AppError) => {
        toast.error(err.message);
        setActingId(null);
      },
    });
  };

  const handleNoShow = (id: string) => {
    if (!window.confirm("Mark as no-show?")) return;
    setActingId(id);
    markNoShow(id, {
      onSuccess: () => {
        toast.success("Marked as no-show");
        setActingId(null);
      },
      onError: (err: AppError) => {
        toast.error(err.message);
        setActingId(null);
      },
    });
  };

  const handleCancel = (id: string, reason: string) => {
    setActingId(id);
    cancelAppt(
      { appointmentId: id, reason },
      {
        onSuccess: () => {
          toast.success("Appointment cancelled");
          setActingId(null);
        },
        onError: (err: AppError) => {
          toast.error(err.message);
          setActingId(null);
        },
      },
    );
  };

  const pageInfo = data?.data?.page;
  const totalPages = pageInfo?.totalPages ?? 0;
  const filtered = all.filter((a) =>
    STATUS_FILTER_MAP[filter].includes(a.status),
  );

  return (
    <div className="space-y-4">
      {/* Sub-tabs */}
      <div
        role="group"
        aria-label="Filter appointment history"
        className="inline-flex max-w-full flex-wrap gap-1 rounded-lg border border-gray-200 bg-white p-1"
      >
        {HISTORY_TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            aria-pressed={filter === t.key}
            onClick={() => {
              setFilter(t.key);
              setPage(0);
            }}
            className={`min-h-10 rounded-lg px-3 py-2 text-sm font-medium transition-colors sm:px-4 ${
              filter === t.key
                ? "bg-blue-700 text-white"
                : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {isLoading ? (
        <div
          role="status"
          className="flex items-center justify-center gap-3 rounded-lg border border-gray-200 bg-white py-12 text-sm text-gray-700"
        >
          <Spinner size="md" />
          Loading appointment history...
        </div>
      ) : isError && !data ? (
        <div
          role="alert"
          className="flex flex-col items-center gap-3 rounded-lg border border-red-200 bg-white px-5 py-12 text-center"
        >
          <p className="text-sm text-red-800">
            Could not load appointment history.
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
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-gray-200 bg-white py-14">
          <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-gray-100 text-gray-700">
            <CalendarDays size={24} />
          </div>
          <p className="text-sm font-medium text-gray-900">
            No {filter === "all" ? "" : filter.replace("_", "-")} appointments
          </p>
          <p className="text-sm text-gray-700">
            Appointments matching this filter will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((appt) => (
            <TodayCard
              key={appt.id}
              appt={appt}
              onComplete={handleComplete}
              onNoShow={handleNoShow}
              onCancel={handleCancel}
              actingId={isPending ? actingId : null}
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
              className="flex min-h-11 items-center gap-1 rounded-lg border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ChevronLeft size={16} aria-hidden="true" /> Prev
            </button>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page >= totalPages - 1}
              className="flex min-h-11 items-center gap-1 rounded-lg border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoryTab;
