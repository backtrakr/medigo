import React from "react";
import { X } from "lucide-react";
import {
  DAY_LABELS,
  type DayOfWeek,
  type ScheduleEntry,
} from "../../../types/doctor-clinic.types";

const ALL_DAYS: DayOfWeek[] = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
];

const timeInputCls =
  "min-h-11 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 " +
  "outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20";

const selectCls =
  "min-h-11 min-w-[120px] rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 " +
  "outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20";

interface ScheduleEntryRowProps {
  entry: ScheduleEntry;
  /** Days already used by OTHER rows — used to filter the day dropdown */
  takenDays: DayOfWeek[];
  onChange: (updated: ScheduleEntry) => void;
  onRemove: () => void;
}

const ScheduleEntryRow: React.FC<ScheduleEntryRowProps> = ({
  entry,
  takenDays,
  onChange,
  onRemove,
}) => {
  // Current row's day is always available to itself; exclude other rows' days
  const availableDays = ALL_DAYS.filter(
    (d) => d === entry.dayOfWeek || !takenDays.includes(d),
  );

  return (
    <div className="flex flex-wrap items-center gap-2">
      <select
        value={entry.dayOfWeek}
        onChange={(e) =>
          onChange({ ...entry, dayOfWeek: e.target.value as DayOfWeek })
        }
        className={selectCls}
      >
        {availableDays.map((d) => (
          <option key={d} value={d} className="bg-white text-gray-900">
            {DAY_LABELS[d] ?? d}
          </option>
        ))}
      </select>

      <input
        type="time"
        value={entry.startTime.slice(0, 5)}
        onChange={(e) =>
          onChange({ ...entry, startTime: `${e.target.value}:00` })
        }
        className={timeInputCls}
      />

      <span className="text-sm text-gray-700">to</span>

      <input
        type="time"
        value={entry.endTime.slice(0, 5)}
        onChange={(e) =>
          onChange({ ...entry, endTime: `${e.target.value}:00` })
        }
        className={timeInputCls}
      />

      <button
        type="button"
        onClick={onRemove}
        className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-700 transition-colors hover:bg-gray-50 hover:text-red-700"
        aria-label={`Remove ${entry.dayOfWeek}`}
      >
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
};

export default ScheduleEntryRow;
