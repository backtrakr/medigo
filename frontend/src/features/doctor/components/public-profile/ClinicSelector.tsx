import React from "react";
import { CheckCircle2, Clock, IndianRupee, MapPin, Phone } from "lucide-react";
import type { DoctorClinicResult } from "../../hooks/useDoctorSearch";
import { DAY_LABELS, type DayOfWeek } from "../../types/doctor-clinic.types";

interface ClinicSelectorProps {
  clinics: DoctorClinicResult[];
  selectedClinic: DoctorClinicResult | null;
  onSelect: (clinic: DoctorClinicResult) => void;
}

const ClinicSelector: React.FC<ClinicSelectorProps> = ({
  clinics,
  selectedClinic,
  onSelect,
}) => (
  <div className="space-y-2">
    <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest px-1">
      Clinic Locations
    </p>
    {clinics.map((clinic) => {
      const isSelected = selectedClinic?.id === clinic.id;
      return (
        <button
          key={clinic.id}
          type="button"
          aria-pressed={isSelected}
          onClick={() => onSelect(clinic)}
          className={[
            "w-full rounded-lg border p-4 text-left transition-colors",
            isSelected
              ? "border-blue-200 bg-[#e8f0fe]"
              : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50",
          ].join(" ")}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p
                className={`truncate text-sm font-semibold ${isSelected ? "text-blue-800" : "text-gray-900"}`}
              >
                {clinic.name}
              </p>
              <p className="text-xs text-gray-700">{clinic.type}</p>
            </div>
            {isSelected && (
              <CheckCircle2
                size={16}
                className="mt-0.5 flex-shrink-0 text-blue-700"
              />
            )}
          </div>

          <div className="mt-2 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-gray-700">
              <MapPin size={11} className="text-gray-700" />
              {clinic.addressLine}, {clinic.city}
            </div>
            {clinic.contactNumber && (
              <div className="flex items-center gap-1.5 text-xs text-gray-700">
                <Phone size={11} className="text-gray-700" />
                {clinic.contactNumber}
              </div>
            )}
            <div className="flex items-center justify-between mt-2">
              <span className="flex items-center gap-1 text-xs text-gray-700">
                <Clock size={11} />
                {clinic.consultationDurationMinutes} min
              </span>
              <span className="flex items-center gap-0.5 text-sm font-semibold text-gray-900">
                <IndianRupee size={12} />
                {clinic.consultationFees}
              </span>
            </div>
            {clinic.schedules.filter((s) => s.active).length > 0 && (
              <div className="flex flex-wrap gap-1 mt-1">
                {clinic.schedules
                  .filter((s) => s.active)
                  .map((s) => (
                    <span
                      key={s.id}
                      className="rounded-full border border-gray-200 bg-gray-100 px-2 py-0.5 text-xs text-gray-700"
                    >
                      {DAY_LABELS[s.dayOfWeek as DayOfWeek]}
                    </span>
                  ))}
              </div>
            )}
          </div>
        </button>
      );
    })}
  </div>
);

export default ClinicSelector;
