import React from "react";
import { CalendarDays, CheckCircle2 } from "lucide-react";
import Spinner from "../../../../shared/components/ui/Spinner";
import { useAuth } from "../../../../shared/hooks/useAuth";

interface SlotPickerProps {
  selectedDate: string;
  slots: { id: string; startTime: string }[];
  slotsLoading: boolean;
  selectedSlotId: string | null;
  bookingSuccess: boolean;
  isBooking: boolean;
  onSlotToggle: (id: string) => void;
  onBook: () => void;
}

const SlotPicker: React.FC<SlotPickerProps> = ({
  selectedDate,
  slots,
  slotsLoading,
  selectedSlotId,
  bookingSuccess,
  isBooking,
  onSlotToggle,
  onBook,
}) => {
  const { isAuthenticated, isPatient } = useAuth();

  const bookLabel =
    isAuthenticated && isPatient
      ? "Book Appointment"
      : isAuthenticated
        ? "Only patients can book"
        : "Sign in to Book";

  return (
    <div>
      <p className="mb-2 flex items-center gap-1.5 px-1 text-xs font-semibold uppercase tracking-widest text-gray-700">
        <CalendarDays size={13} />
        Available Slots — {selectedDate}
      </p>
      <div className="rounded-lg border border-gray-200 bg-white p-4">
        {slotsLoading ? (
          <div className="flex items-center justify-center py-6">
            <Spinner size="sm" />
          </div>
        ) : slots.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-sm text-gray-700">
              No slots available for this date.
            </p>
            <p className="mt-1 text-xs text-gray-700">Try a different date.</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {slots.map((slot) => (
              <button
                key={slot.id}
                type="button"
                aria-pressed={selectedSlotId === slot.id}
                onClick={() => onSlotToggle(slot.id)}
                className={[
                  "min-h-11 rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
                  selectedSlotId === slot.id
                    ? "border-blue-700 bg-blue-700 text-white"
                    : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50",
                ].join(" ")}
              >
                {slot.startTime.slice(0, 5)}
              </button>
            ))}
          </div>
        )}

        {selectedSlotId && (
          <div className="mt-4 border-t border-gray-100 pt-4">
            {bookingSuccess ? (
            <div className="flex items-center gap-2 text-sm font-medium text-green-800">
                <CheckCircle2 size={16} />
                Booking confirmed! Redirecting...
              </div>
            ) : (
              <button
              type="button"
                onClick={onBook}
                disabled={isBooking}
              className="flex min-h-11 items-center gap-2 rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isBooking && <Spinner size="sm" />}
                {bookLabel}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SlotPicker;
