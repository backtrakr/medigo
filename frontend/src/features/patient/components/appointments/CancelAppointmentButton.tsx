import React from "react";
import { XCircle } from "lucide-react";
import Spinner from "../../../../shared/components/ui/Spinner";

interface CancelAppointmentButtonProps {
  isCancelling: boolean;
  onCancel: () => void;
}

const CancelAppointmentButton: React.FC<CancelAppointmentButtonProps> = ({
  isCancelling,
  onCancel,
}) => {
  return (
    <button
      type="button"
      onClick={onCancel}
      disabled={isCancelling}
      className="flex min-h-11 items-center gap-2 rounded-lg border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-800 transition-colors hover:border-red-300 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {isCancelling ? (
        <>
          <Spinner size="sm" className="animate-spin" />
          Cancelling...
        </>
      ) : (
        <>
          <XCircle size={15} />
          Cancel Appointment
        </>
      )}
    </button>
  );
};

export default CancelAppointmentButton;
