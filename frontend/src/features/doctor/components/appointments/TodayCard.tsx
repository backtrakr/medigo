import React, { useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  UserCircle,
  X,
  XCircle,
} from "lucide-react";
import Spinner from "../../../../shared/components/ui/Spinner";
import type { AppointmentResponse } from "../../types/doctor-appointment.types";
import {
  APPOINTMENT_STATUS_COLORS,
  APPOINTMENT_STATUS_LABELS,
} from "../../types/doctor-appointment.types";
import { toast } from "sonner";

const fmtTime = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
};

const fmtDate = (d?: string) => {
  if (!d) return "—";
  const parsed = new Date(d);
  if (Number.isNaN(parsed.getTime())) return "—";
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

interface TodayCardProps {
  appt: AppointmentResponse;
  onComplete: (id: string) => void;
  onNoShow: (id: string) => void;
  onCancel: (id: string, reason: string) => void;
  actingId: string | null;
}

const TodayCard: React.FC<TodayCardProps> = ({
  appt,
  onComplete,
  onNoShow,
  onCancel,
  actingId,
}) => {
  const [showCancelForm, setShowCancelForm] = useState(false);
  const [cancelReason, setCancelReason] = useState("");

  const isActing = actingId === appt.id;
  const statusClass =
    APPOINTMENT_STATUS_COLORS[
      appt.status as keyof typeof APPOINTMENT_STATUS_COLORS
    ] ?? "bg-gray-100 text-gray-700";
  const statusLabel =
    APPOINTMENT_STATUS_LABELS[
      appt.status as keyof typeof APPOINTMENT_STATUS_LABELS
    ] ?? appt.status;

  const canAct = appt.status === "CONFIRMED";

  const handleCancelSubmit = () => {
    if (!cancelReason.trim()) {
      toast.error("Please provide a reason for cancellation");
      return;
    }
    onCancel(appt.id, cancelReason.trim());
    setShowCancelForm(false);
    setCancelReason("");
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      {/* Header row */}
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-blue-700">
            <UserCircle size={20} />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-gray-700">Patient ID</p>
            <p className="max-w-[160px] truncate font-mono text-sm font-medium text-gray-900">
              {appt.patientId}
            </p>
          </div>
        </div>
        <span
          className={`flex-shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${statusClass}`}
        >
          {statusLabel}
        </span>
      </div>

      {/* Time info */}
      <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-700">
        <span className="flex items-center gap-1.5">
          <Clock size={14} className="text-gray-700" />
          {fmtTime(appt.startTime)} – {fmtTime(appt.endTime)}
        </span>
        <span className="flex items-center gap-1.5">
          <CalendarDays size={14} className="text-gray-700" />
          {fmtDate(appt.slotDate || appt.appointmentDate)}
        </span>
      </div>

      {/* Cancellation reason */}
      {appt.status === "CANCELLED" && appt.cancellationReason && (
        <p className="mb-3 truncate text-sm text-red-800">
          Reason: {appt.cancellationReason}
        </p>
      )}

      {/* Action buttons — CONFIRMED only */}
      {canAct && !showCancelForm && (
        <div className="flex flex-wrap items-center gap-2 border-t border-gray-100 pt-3">
          <button
            type="button"
            onClick={() => onComplete(appt.id)}
            disabled={isActing}
            className="flex min-h-11 items-center gap-1.5 rounded-lg bg-green-700 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isActing ? <Spinner size="sm" /> : <CheckCircle2 size={16} />}
            Mark Complete
          </button>
          <button
            type="button"
            onClick={() => onNoShow(appt.id)}
            disabled={isActing}
            className="flex min-h-11 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isActing ? <Spinner size="sm" /> : <XCircle size={16} />}
            No Show
          </button>
          <button
            type="button"
            onClick={() => setShowCancelForm(true)}
            disabled={isActing}
            className="flex min-h-11 items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-2 text-sm font-medium text-red-800 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={16} />
            Cancel
          </button>
        </div>
      )}

      {/* Inline cancel form */}
      {showCancelForm && (
        <div className="mt-3 space-y-2 border-t border-gray-100 pt-3">
          <textarea
            value={cancelReason}
            onChange={(e) => setCancelReason(e.target.value)}
            placeholder="Reason for cancellation..."
            rows={2}
            aria-label="Reason for cancellation"
            className="w-full resize-none rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-500 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setShowCancelForm(false);
                setCancelReason("");
              }}
              className="flex min-h-11 items-center gap-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
            >
              <X size={11} /> Discard
            </button>
            <button
              type="button"
              onClick={handleCancelSubmit}
              disabled={isActing}
              className="flex min-h-11 items-center gap-1 rounded-lg bg-red-700 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isActing ? <Spinner size="sm" /> : null}
              Confirm Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TodayCard;
