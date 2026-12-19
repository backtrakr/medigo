import React, { useState } from "react";
import { AlertTriangle, CalendarDays, Plus, X } from "lucide-react";
import {
  useDoctorSchedule,
  useSetSchedule,
  useUpdateSchedule,
  useDeleteScheduleDay,
} from "../../../hooks/useDoctorSchedule";
import Spinner from "../../../../../shared/components/ui/Spinner";
import {
  type DayOfWeek,
  type ClinicScheduleRequest,
  type ScheduleEntry,
} from "../../../types/doctor-clinic.types";
import { AppError } from "../../../../../shared/utils/errorParser";
import { toast } from "sonner";
import ScheduleViewList from "./ScheduleViewList";
import ScheduleEditor from "./ScheduleEditor";

const ALL_DAYS: DayOfWeek[] = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
];

const DEFAULT_ENTRY: ScheduleEntry = {
  dayOfWeek: "MONDAY",
  startTime: "09:00:00",
  endTime: "17:00:00",
};

const toDateInputValue = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

interface ClinicSchedulePanelProps {
  clinicId: string;
}

const ClinicSchedulePanel: React.FC<ClinicSchedulePanelProps> = ({
  clinicId,
}) => {
  const { data: scheduleRes, isLoading } = useDoctorSchedule(clinicId);
  const { mutate: setSchedule, isPending: isSetting } =
    useSetSchedule(clinicId);
  const { mutate: updateSchedule, isPending: isUpdating } =
    useUpdateSchedule(clinicId);
  const { mutate: deleteDay, isPending: isDeleting } =
    useDeleteScheduleDay(clinicId);

  const existingSchedules = scheduleRes?.data ?? [];
  const hasSchedule = existingSchedules.length > 0;
  const isPending = isSetting || isUpdating;

  const todayDate = new Date();
  const today = toDateInputValue(todayDate);
  const thirtyDaysLaterDate = new Date(todayDate);
  thirtyDaysLaterDate.setDate(thirtyDaysLaterDate.getDate() + 30);
  const thirtyDaysLater = toDateInputValue(thirtyDaysLaterDate);

  const [isEditing, setIsEditing] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [deletingDay, setDeletingDay] = useState<string | null>(null);
  const [deleteTargetDay, setDeleteTargetDay] = useState<string | null>(null);
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(thirtyDaysLater);
  const [entries, setEntries] = useState<ScheduleEntry[]>([
    { ...DEFAULT_ENTRY },
  ]);

  const openEditor = () => {
    if (hasSchedule) {
      // Populate form from live data — no stale prop dependency
      setEntries(
        existingSchedules.map((s) => ({
          dayOfWeek: s.dayOfWeek,
          startTime: s.startTime,
          endTime: s.endTime,
        })),
      );
    } else {
      setEntries([{ ...DEFAULT_ENTRY }]);
    }
    setFormError(null);
    setIsEditing(true);
  };

  const closeEditor = () => {
    setIsEditing(false);
    setFormError(null);
    setEntries([{ ...DEFAULT_ENTRY }]);
  };

  const handleAddEntry = () => {
    const usedDays = entries.map((e) => e.dayOfWeek);
    const nextAvailable = ALL_DAYS.find((d) => !usedDays.includes(d));
    if (!nextAvailable) {
      toast.error("All 7 days are already added");
      return;
    }
    setEntries((prev) => [
      ...prev,
      { dayOfWeek: nextAvailable, startTime: "09:00:00", endTime: "17:00:00" },
    ]);
  };

  const handleEntryChange = (index: number, updated: ScheduleEntry) => {
    setEntries((prev) => prev.map((e, i) => (i === index ? updated : e)));
  };

  const handleEntryRemove = (index: number) => {
    if (entries.length === 1) {
      toast.error("At least one day is required in a schedule");
      return;
    }
    setEntries((prev) => prev.filter((_, i) => i !== index));
  };

  const validate = (): boolean => {
    if (!startDate || !endDate) {
      setFormError("Start date and end date are required");
      return false;
    }
    if (startDate > endDate) {
      setFormError("End date must be after start date");
      return false;
    }
    for (const e of entries) {
      if (e.startTime >= e.endTime) {
        setFormError(`End time must be after start time for ${e.dayOfWeek}`);
        return false;
      }
    }
    // Guard against duplicates introduced via rapid UI interaction
    const days = entries.map((e) => e.dayOfWeek);
    if (new Set(days).size !== days.length) {
      setFormError("Each day can only appear once");
      return false;
    }
    return true;
  };

  const handleSave = () => {
    setFormError(null);
    if (!validate()) return;

    const payload: ClinicScheduleRequest = {
      schedules: entries,
      startDate,
      endDate,
    };

    const onSuccess = () => {
      toast.success(
        hasSchedule ? "Schedule updated" : "Schedule set successfully",
      );
      closeEditor();
    };
    const onError = (err: AppError) => setFormError(err.message);

    hasSchedule
      ? updateSchedule(payload, { onSuccess, onError })
      : setSchedule(payload, { onSuccess, onError });
  };

  const handleDeleteDay = (dayOfWeek: string) => {
    setDeleteTargetDay(dayOfWeek);
  };

  const confirmDeleteDay = () => {
    if (!deleteTargetDay) return;

    const dayOfWeek = deleteTargetDay;
    setDeletingDay(dayOfWeek);
    deleteDay(dayOfWeek, {
      onSuccess: () => {
        toast.success(`${dayOfWeek} schedule removed`);
        setDeletingDay(null);
        setDeleteTargetDay(null);
      },
      onError: (err: AppError) => {
        toast.error(err.message);
        setDeletingDay(null);
        setDeleteTargetDay(null);
      },
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 py-2">
        <Spinner size="sm" />
        <span className="text-sm text-gray-700">Loading schedule...</span>
      </div>
    );
  }

  return (
    <div className="mt-4 border-t border-gray-100 pt-4">
      {/* Section header */}
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <CalendarDays size={16} className="text-blue-700" />
          <p className="text-sm font-semibold text-gray-900">Schedule</p>
        </div>
        {!isEditing && (
          <button
            type="button"
            onClick={openEditor}
            className="flex min-h-10 items-center gap-1 rounded-lg bg-blue-700 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800"
          >
            <Plus size={16} aria-hidden="true" />
            {hasSchedule ? "Edit Schedule" : "Set Schedule"}
          </button>
        )}
      </div>

      {/* View mode */}
      {!isEditing &&
        (hasSchedule ? (
          <ScheduleViewList
            schedules={existingSchedules}
            deletingDay={deletingDay}
            isDeleting={isDeleting}
            onDeleteDay={handleDeleteDay}
          />
        ) : (
          <p className="text-sm text-gray-700">
            No schedule configured yet
          </p>
        ))}

      {/* Edit mode */}
      {isEditing && (
        <ScheduleEditor
          startDate={startDate}
          endDate={endDate}
          minDate={today}
          entries={entries}
          isPending={isPending}
          formError={formError}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
          onEntryChange={handleEntryChange}
          onEntryRemove={handleEntryRemove}
          onAddEntry={handleAddEntry}
          onSave={handleSave}
          onCancel={closeEditor}
        />
      )}

      {deleteTargetDay && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="remove-schedule-title"
            aria-describedby="remove-schedule-description"
            className="w-full max-w-md rounded-lg border border-gray-200 bg-white shadow-xl"
          >
            <div className="flex items-start gap-3 px-5 pb-3 pt-5 sm:px-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-700">
                <AlertTriangle size={18} aria-hidden="true" />
              </div>
              <div>
                <h3
                  id="remove-schedule-title"
                  className="text-base font-semibold text-gray-900"
                >
                  Remove {deleteTargetDay} Schedule?
                </h3>
                <p
                  id="remove-schedule-description"
                  className="mt-1 text-sm text-gray-700"
                >
                  This will delete the schedule entry for this day.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDeleteTargetDay(null)}
                disabled={isDeleting}
                aria-label="Close confirmation"
                className="ml-auto inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col-reverse gap-2 border-t border-gray-100 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
              <button
                type="button"
                onClick={() => setDeleteTargetDay(null)}
                disabled={isDeleting}
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteDay}
                disabled={isDeleting}
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Yes, Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClinicSchedulePanel;
