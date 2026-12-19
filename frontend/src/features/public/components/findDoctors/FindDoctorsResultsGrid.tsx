import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Clock,
  IndianRupee,
  MapPin,
  Stethoscope,
  UserCircle,
} from "lucide-react";
import {
  type Specialization,
  SPECIALIZATION_LABELS,
} from "../../../doctor/types/doctor.types";
import Spinner from "../../../../shared/components/ui/Spinner";

interface Clinic {
  id: string;
  name: string;
  type: string;
  consultationFees: number;
  consultationDurationMinutes: number;
  city: string;
  state: string;
  active: boolean;
}

export interface DoctorResult {
  id: string;
  firstName: string;
  lastName: string;
  profilePhotoUrl: string | null;
  specialization: string | null;
  qualification: string | null;
  yearsOfExperience: number | null;
  bio: string | null;
  languagesSpoken: string[];
  clinics: Clinic[];
}

const DoctorCard: React.FC<{ doctor: DoctorResult }> = ({ doctor }) => {
  const navigate = useNavigate();
  const primaryClinic =
    doctor.clinics.find((c) => c.active) ?? doctor.clinics[0];
  const specLabel = doctor.specialization
    ? (SPECIALIZATION_LABELS[doctor.specialization as Specialization] ??
      doctor.specialization)
    : null;

  return (
    <button
      type="button"
      onClick={() => navigate(`/doctors/${doctor.id}`)}
      className="group w-full rounded-lg border border-gray-200 bg-white p-5 text-left transition-colors hover:border-gray-300 hover:bg-gray-50"
    >
      {/* Doctor header */}
      <div className="flex items-start gap-3">
        {doctor.profilePhotoUrl ? (
          <img
            src={doctor.profilePhotoUrl}
            alt={`Dr. ${doctor.firstName}`}
            className="h-14 w-14 flex-shrink-0 rounded-full border border-gray-200 object-cover"
          />
        ) : (
          <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-blue-700">
            <UserCircle size={26} />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-tight text-gray-900 transition-colors group-hover:text-blue-700">
            Dr. {doctor.firstName} {doctor.lastName}
          </p>
          {specLabel && (
            <span className="mt-0.5 inline-block text-xs font-medium text-blue-700">
              {specLabel}
            </span>
          )}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1">
            {doctor.qualification && (
              <span className="text-xs text-gray-700">
                {doctor.qualification}
              </span>
            )}
            {doctor.yearsOfExperience != null && (
              <>
                <span className="text-gray-500">·</span>
                <span className="flex items-center gap-0.5 text-xs text-gray-700">
                  <Clock size={10} className="text-gray-700" />
                  {doctor.yearsOfExperience} yrs
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Bio */}
      {doctor.bio && (
        <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-gray-700">
          {doctor.bio}
        </p>
      )}

      {/* Primary clinic strip */}
      {primaryClinic && (
        <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
          <div className="flex min-w-0 items-center gap-1.5 text-xs text-gray-700">
            <MapPin size={11} className="flex-shrink-0 text-gray-700" />
            <span className="truncate">
              {primaryClinic.city}, {primaryClinic.state}
            </span>
          </div>
          <div className="flex flex-shrink-0 items-center gap-0.5 text-sm font-semibold text-gray-900">
            <IndianRupee size={12} />
            {primaryClinic.consultationFees.toLocaleString("en-IN")}
          </div>
        </div>
      )}

      {/* Language pills */}
      {doctor.languagesSpoken.length > 0 && (
        <div className="flex gap-1.5 mt-3 flex-wrap">
          {doctor.languagesSpoken.slice(0, 3).map((lang) => (
            <span
              key={lang}
              className="rounded-full border border-gray-200 bg-gray-100 px-2 py-0.5 text-xs text-gray-700"
            >
              {lang}
            </span>
          ))}
          {doctor.languagesSpoken.length > 3 && (
            <span className="text-xs text-gray-700">
              +{doctor.languagesSpoken.length - 3}
            </span>
          )}
        </div>
      )}

      {/* CTA */}
      <div className="mt-3 text-xs font-semibold text-blue-700 transition-colors group-hover:text-blue-800">
        View Profile & Book →
      </div>
    </button>
  );
};

interface FindDoctorsResultsGridProps {
  doctors: DoctorResult[];
  isLoading: boolean;
  isFetching: boolean;
  total: number;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

const FindDoctorsResultsGrid: React.FC<FindDoctorsResultsGridProps> = ({
  doctors,
  isLoading,
  isFetching,
  total,
  hasActiveFilters,
  onClearFilters,
}) => {
  if (isLoading || isFetching) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-4">
          <Spinner size="lg" />
          <p className="text-sm text-gray-500 animate-pulse">
            Searching doctors...
          </p>
        </div>
      </div>
    );
  }

  if (doctors.length === 0) {
    return (
      <div className="flex flex-col items-center py-20 gap-4">
        <div className="w-16 h-16 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
          <Stethoscope size={26} className="text-gray-600" />
        </div>
        <div className="text-center">
          <p className="text-sm font-semibold text-gray-400">
            No doctors found
          </p>
          <p className="text-xs text-gray-600 mt-1 max-w-xs">
            Try adjusting your search filters or searching by a different name.
          </p>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="text-sm text-blue-500 hover:text-blue-400 transition-colors underline underline-offset-2"
          >
            Clear filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-xs text-gray-500">
        <span className="font-semibold text-gray-300">{total}</span> doctor
        {total !== 1 ? "s" : ""} found
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {doctors.map((doc) => (
          <DoctorCard key={doc.id} doctor={doc} />
        ))}
      </div>
    </div>
  );
};

export default FindDoctorsResultsGrid;
