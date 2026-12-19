import React from "react";
import { Trash2 } from "lucide-react";
import Spinner from "../../../../../shared/components/ui/Spinner";
import { DAY_LABELS, type DayOfWeek } from "../../../types/doctor-clinic.types";

interface ScheduleRow {
  id: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  active: boolean;
}

interface ScheduleViewListProps {
  schedules: ScheduleRow[];
  deletingDay: string | null;
  isDeleting: boolean;
  onDeleteDay: (dayOfWeek: string) => void;
}

/**
 * Read-only view of existing schedule entries.
 * Each row shows day, time range, active status, and a delete button.
 */
const ScheduleViewList: React.FC<ScheduleViewListProps> = ({
  schedules,
  deletingDay,
  isDeleting,
  onDeleteDay,
}) => (
  <div className="space-y-1.5">
    {schedules.map((s) => (
      <div
        key={s.id}
        className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-3 py-2"
      >
        <div className="flex items-center gap-3">
          <span
            className={`w-8 text-xs font-semibold ${
              s.active ? "text-gray-900" : "text-gray-700"
            }`}
          >
            {DAY_LABELS[s.dayOfWeek as DayOfWeek] ?? s.dayOfWeek}
          </span>
          <span className="text-sm text-gray-700">
            {s.startTime.slice(0, 5)} – {s.endTime.slice(0, 5)}
          </span>
          {!s.active && (
            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">
              Inactive
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onDeleteDay(s.dayOfWeek)}
          disabled={isDeleting && deletingDay === s.dayOfWeek}
          className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-700 transition-colors hover:bg-gray-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          aria-label={`Delete ${s.dayOfWeek} schedule`}
        >
          {isDeleting && deletingDay === s.dayOfWeek ? (
            <Spinner size="sm" />
          ) : (
            <Trash2 size={16} />
          )}
        </button>
      </div>
    ))}
  </div>
);

export default ScheduleViewList;
