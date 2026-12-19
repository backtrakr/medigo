import React from "react";
import { Plus, X, Check } from "lucide-react";
import { FormError } from "../../../../../shared/components/ui/FormError";
import Spinner from "../../../../../shared/components/ui/Spinner";
import {
  type DayOfWeek,
  type ScheduleEntry,
} from "../../../types/doctor-clinic.types";
import ScheduleEntryRow from "./ScheduleEntryRow";

const ALL_DAYS: DayOfWeek[] = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
];

const dateInputCls =
  "min-h-11 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 " +
  "outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20";

interface ScheduleEditorProps {
  startDate: string;
  endDate: string;
  minDate: string;
  entries: ScheduleEntry[];
  isPending: boolean;
  formError: string | null;
  onStartDateChange: (val: string) => void;
  onEndDateChange: (val: string) => void;
  onEntryChange: (index: number, updated: ScheduleEntry) => void;
  onEntryRemove: (index: number) => void;
  onAddEntry: () => void;
  onSave: () => void;
  onCancel: () => void;
}

/**
 * Pure UI editor for clinic schedule.
 * All state and mutation logic lives in ClinicSchedulePanel (the orchestrator).
 */
const ScheduleEditor: React.FC<ScheduleEditorProps> = ({
  startDate,
  endDate,
  minDate,
  entries,
  isPending,
  formError,
  onStartDateChange,
  onEndDateChange,
  onEntryChange,
  onEntryRemove,
  onAddEntry,
  onSave,
  onCancel,
}) => (
  <div className="space-y-4 rounded-lg border border-gray-200 bg-gray-50 p-4">
    <FormError error={formError} />

    {/* Date range */}
    <div className="flex flex-wrap items-end gap-4">
      <div>
        <label
          htmlFor="schedule-effective-from"
          className="mb-1.5 block text-sm font-medium text-gray-700"
        >
          Effective From
        </label>
        <input
          id="schedule-effective-from"
          type="date"
          value={startDate}
          min={minDate}
          onChange={(e) => onStartDateChange(e.target.value)}
          className={dateInputCls}
        />
      </div>
      <div>
        <label
          htmlFor="schedule-effective-until"
          className="mb-1.5 block text-sm font-medium text-gray-700"
        >
          Effective Until
        </label>
        <input
          id="schedule-effective-until"
          type="date"
          value={endDate}
          min={startDate || minDate}
          onChange={(e) => onEndDateChange(e.target.value)}
          className={dateInputCls}
        />
      </div>
    </div>

    {/* Day entries */}
    <div className="space-y-2">
      <p className="text-sm font-medium text-gray-700">Days &amp; Times</p>
      {entries.map((entry, idx) => (
        <ScheduleEntryRow
          key={entry.dayOfWeek} // stable key — days are unique in the list
          entry={entry}
          takenDays={entries
            .filter((_, i) => i !== idx)
            .map((e) => e.dayOfWeek)}
          onChange={(updated) => onEntryChange(idx, updated)}
          onRemove={() => onEntryRemove(idx)}
        />
      ))}

      {entries.length < ALL_DAYS.length && (
        <button
          type="button"
          onClick={onAddEntry}
          className="mt-1 flex min-h-10 items-center gap-1 rounded-lg px-2 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50 hover:text-blue-800"
        >
          <Plus size={16} aria-hidden="true" />
          Add another day
        </button>
      )}
    </div>

    {/* Actions */}
    <div className="flex gap-2">
      <button
        type="button"
        onClick={onCancel}
        className="flex min-h-11 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
      >
        <X size={16} aria-hidden="true" /> Cancel
      </button>
      <button
        type="button"
        onClick={onSave}
        disabled={isPending}
        className="flex min-h-11 items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? (
          <Spinner size="sm" />
        ) : (
          <Check size={16} aria-hidden="true" />
        )}
        Save Schedule
      </button>
    </div>
  </div>
);

export default ScheduleEditor;
