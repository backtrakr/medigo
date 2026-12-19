import React, { useMemo } from "react";
import { ChevronLeft, ChevronRight, RefreshCw } from "lucide-react";
import type { DayOfWeek } from "../../types/doctor-clinic.types";

interface CalendarPickerProps {
  availableDates: Set<string>;
  selectedDate: string;
  onSelect: (date: string) => void;
  clinicDays: DayOfWeek[];
  viewYear: number;
  viewMonth: number;
  onMonthChange: (year: number, month: number) => void;
  availabilityEnabled: boolean;
  isLoadingAvailability: boolean;
  isAvailabilityError: boolean;
  onRetryAvailability: () => void;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const DAY_HEADER = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const BACKEND_TO_JS_DAY: Record<DayOfWeek, number> = {
  SUNDAY: 0,
  MONDAY: 1,
  TUESDAY: 2,
  WEDNESDAY: 3,
  THURSDAY: 4,
  FRIDAY: 5,
  SATURDAY: 6,
};

const CalendarPicker: React.FC<CalendarPickerProps> = ({
  availableDates,
  selectedDate,
  onSelect,
  clinicDays,
  viewYear,
  viewMonth,
  onMonthChange,
  availabilityEnabled,
  isLoadingAvailability,
  isAvailabilityError,
  onRetryAvailability,
}) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const clinicJsDays = useMemo(
    () => new Set(clinicDays.map((d) => BACKEND_TO_JS_DAY[d])),
    [clinicDays],
  );

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const formatDate = (day: number) => {
    const mm = String(viewMonth + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    return `${viewYear}-${mm}-${dd}`;
  };

  const changeMonth = (offset: number) => {
    const nextMonth = new Date(viewYear, viewMonth + offset, 1);
    onMonthChange(nextMonth.getFullYear(), nextMonth.getMonth());
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      {/* Month nav */}
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => changeMonth(-1)}
          aria-label="Previous month"
          className="flex min-h-10 min-w-10 items-center justify-center rounded-lg text-gray-700 transition-colors hover:bg-gray-100"
        >
          <ChevronLeft size={18} />
        </button>
        <span className="text-sm font-semibold text-gray-900">
          {MONTH_NAMES[viewMonth]} {viewYear}
        </span>
        <button
          type="button"
          onClick={() => changeMonth(1)}
          aria-label="Next month"
          className="flex min-h-10 min-w-10 items-center justify-center rounded-lg text-gray-700 transition-colors hover:bg-gray-100"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-2">
        {DAY_HEADER.map((d) => (
          <div
            key={d}
            className="py-1 text-center text-xs font-medium text-gray-700"
          >
            {d}
          </div>
        ))}
      </div>

      {/* Date cells */}
      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((day, idx) => {
          if (day === null) return <div key={`empty-${idx}`} />;
          const dateStr = formatDate(day);
          const cellDate = new Date(viewYear, viewMonth, day);
          const isPast = cellDate < today;
          const jsDayOfWeek = cellDate.getDay();
          const isClinicDay = clinicJsDays.has(jsDayOfWeek);
          const hasSlots = availableDates.has(dateStr);
          const isSelected = dateStr === selectedDate;
          const isToday = cellDate.getTime() === today.getTime();
          const availabilityKnown =
            availabilityEnabled &&
            !isLoadingAvailability &&
            !isAvailabilityError;
          const isSelectable =
            !isPast &&
            (hasSlots || (!availabilityKnown && isClinicDay));

          return (
            <button
              key={dateStr}
              type="button"
              disabled={!isSelectable}
              onClick={() => onSelect(dateStr)}
              aria-label={`${dateStr}${hasSlots ? ", available" : ""}`}
              className={[
                "relative mx-auto flex h-10 w-10 items-center justify-center rounded-full text-xs font-medium transition-colors",
                isSelected
                  ? "bg-blue-700 text-white"
                  : hasSlots
                    ? "bg-green-700 text-white hover:bg-green-800"
                    : !availabilityKnown && isClinicDay && !isPast
                      ? "text-gray-700 hover:bg-gray-100"
                      : "cursor-not-allowed text-gray-400",
                isToday && !isSelected ? "ring-1 ring-blue-600" : "",
              ].join(" ")}
            >
              {day}
              {hasSlots && (
                <span
                  className={`absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full ${
                    isSelected ? "bg-green-200" : "bg-green-700"
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-gray-100 pt-3">
        <div className="flex items-center gap-1.5">
          <div className="h-3 w-3 rounded-full bg-green-700" />
          <span className="text-xs text-gray-700">Available</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-3 w-3 rounded-full bg-blue-700" />
          <span className="text-xs text-gray-700">Selected</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-3 w-3 rounded-full ring-1 ring-blue-600" />
          <span className="text-xs text-gray-700">Today</span>
        </div>
      </div>

      {isLoadingAvailability && availabilityEnabled && (
        <p role="status" className="mt-3 text-xs text-gray-700">
          Checking available dates…
        </p>
      )}
      {!isLoadingAvailability &&
        availabilityEnabled &&
        !isAvailabilityError &&
        availableDates.size === 0 && (
          <p className="mt-3 text-xs text-gray-700">
            No available slots this month.
          </p>
        )}
      {isAvailabilityError && availabilityEnabled && (
        <div className="mt-3 flex items-center justify-between gap-3">
          <p role="alert" className="text-xs text-red-700">
            Could not load available dates.
          </p>
          <button
            type="button"
            onClick={onRetryAvailability}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            <RefreshCw size={14} aria-hidden="true" />
            Retry
          </button>
        </div>
      )}
    </div>
  );
};

export default CalendarPicker;
