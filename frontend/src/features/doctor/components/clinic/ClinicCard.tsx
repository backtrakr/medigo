import React from "react";
import {
  Building2,
  Pencil,
  Trash2,
  IndianRupee,
  Clock,
  Phone,
  MapPin,
} from "lucide-react";
import Spinner from "../../../../shared/components/ui/Spinner";
import {
  CLINIC_TYPE_LABELS,
  type ClinicResponse,
} from "../../types/doctor-clinic.types";
import ClinicSchedulePanel from "./schedule/ClinicSchedulePanel";

interface ClinicCardProps {
  clinic: ClinicResponse;
  onEdit: () => void;
  onDelete: () => void;
  isDeleting: boolean;
}

const ClinicCard: React.FC<ClinicCardProps> = ({
  clinic,
  onEdit,
  onDelete,
  isDeleting,
}) => (
  <div className="overflow-hidden rounded-lg border border-gray-200 bg-white transition-colors hover:border-gray-300">
    {/* Header */}
    <div className="flex flex-col gap-3 border-b border-gray-100 px-5 py-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
          <Building2 size={16} />
        </div>
        <div>
          <h3 className="break-words text-sm font-semibold text-gray-900">
            {clinic.name}
          </h3>
          <p className="text-xs text-gray-700">
            {CLINIC_TYPE_LABELS[clinic.type] || clinic.type}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 self-end sm:self-auto">
        <span
          className={`text-xs px-2 py-0.5 rounded-full font-medium ${
            clinic.active
              ? "bg-green-50 text-green-800"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          {clinic.active ? "Active" : "Inactive"}
        </span>
        <button
          onClick={onEdit}
          className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-700 transition-colors hover:bg-gray-50"
          aria-label="Edit clinic"
        >
          <Pencil size={16} />
        </button>
        <button
          onClick={onDelete}
          disabled={isDeleting}
          className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-red-200 bg-white text-red-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Delete clinic"
        >
          {isDeleting ? <Spinner size="sm" /> : <Trash2 size={16} />}
        </button>
      </div>
    </div>

    {/* Info grid */}
    <div className="grid grid-cols-1 gap-3 px-5 py-4 sm:grid-cols-3">
      <div className="flex items-center gap-2">
        <IndianRupee size={13} className="flex-shrink-0 text-blue-700" />
        <div>
          <p className="text-xs text-gray-700">Fees</p>
          <p className="text-sm font-medium text-gray-900">
            ₹{clinic.consultationFees}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Clock size={13} className="flex-shrink-0 text-blue-700" />
        <div>
          <p className="text-xs text-gray-700">Duration</p>
          <p className="text-sm font-medium text-gray-900">
            {clinic.consultationDurationMinutes} min
          </p>
        </div>
      </div>

      {clinic.contactNumber && (
        <div className="flex items-center gap-2">
          <Phone size={13} className="flex-shrink-0 text-blue-700" />
          <div>
            <p className="text-xs text-gray-700">Contact</p>
            <p className="text-sm font-medium text-gray-900">
              {clinic.contactNumber}
            </p>
          </div>
        </div>
      )}

      <div className="flex items-start gap-2 sm:col-span-3">
        <MapPin size={13} className="mt-0.5 flex-shrink-0 text-blue-700" />
        <div>
          <p className="text-xs text-gray-700">Address</p>
          <p className="text-sm text-gray-700">
            {clinic.addressLine}, {clinic.city}, {clinic.state} —{" "}
            {clinic.pincode}
          </p>
          {clinic.country && (
            <p className="text-xs text-gray-700">{clinic.country}</p>
          )}
        </div>
      </div>
    </div>

    {/* Schedule panel — hasExistingSchedule prop removed; panel self-derives from fetch */}
    <div className="px-5 pb-5">
      <ClinicSchedulePanel clinicId={clinic.id} />
    </div>
  </div>
);

export default ClinicCard;
