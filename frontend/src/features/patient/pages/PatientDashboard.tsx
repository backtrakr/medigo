import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, User, MapPin, CalendarDays } from "lucide-react";

import { usePatientProfile } from "../hooks/usePatientProfile";
import { usePatientAddress } from "../hooks/usePatientAddress";
import { ROUTES } from "../../../routes/routePaths";
import { BLOOD_GROUP_LABELS, GENDER_LABELS } from "../types/patient.types";

import DashboardCard from "../../../shared/components/dashboard/DashboardCard";
import HeroStrip from "../../../shared/components/dashboard/HeroStrip";
import InfoRow from "../../../shared/components/dashboard/InfoRow";
import QuickStats, {
  type StatItem,
} from "../../../shared/components/dashboard/QuickStats";
import { useAuthStore } from "../../../store/authStore";

const PatientDashboard = () => {
  const {
    data: profileRes,
    isLoading: profileLoading,
    isError: profileHasError,
    refetch: refetchProfile,
  } = usePatientProfile();
  const {
    data: addressRes,
    isLoading: addressLoading,
    isError: addressHasError,
    refetch: refetchAddress,
  } = usePatientAddress();
  const updateUser = useAuthStore((state) => state.updateUser);

  const profile = profileRes?.data;
  const address = addressRes?.data;

  useEffect(() => {
    if (profile) {
      updateUser({ profilePhotoUrl: profile.profilePhotoUrl });
    }
  }, [profile, updateUser]);

  const stats: StatItem[] = [
    {
      label: "Gender",
      value: profile?.gender ? GENDER_LABELS[profile.gender] : null,
    },
    {
      label: "Blood Group",
      value: profile?.bloodGroup
        ? BLOOD_GROUP_LABELS[profile.bloodGroup]
        : null,
    },
    { label: "City", value: address?.city ?? null },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Welcome back, {profile?.firstName || "Patient"}
        </p>
      </header>

      <HeroStrip
        name={profile ? `${profile.firstName} ${profile.lastName}` : null}
        subtitle={profile?.phoneNumber}
        profilePhotoUrl={profile?.profilePhotoUrl}
        isLoading={profileLoading}
      />

      <QuickStats stats={stats} />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <DashboardCard
          title="Profile"
          icon={<User size={18} />}
          to={ROUTES.patientProfile}
          isLoading={profileLoading}
        >
          {profileHasError && !profile ? (
            <div className="py-3" role="alert">
              <p className="text-sm text-red-700">
                We couldn&apos;t load your profile details.
              </p>
              <button
                type="button"
                onClick={() => void refetchProfile()}
                className="mt-2 inline-flex min-h-10 items-center rounded-lg px-2 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50"
              >
                Try again
              </button>
            </div>
          ) : profile ? (
            <>
              <InfoRow label="First Name" value={profile.firstName} />
              <InfoRow label="Last Name" value={profile.lastName} />
              <InfoRow label="Email" value={profile.email} />
              <InfoRow label="Date of Birth" value={profile.dateOfBirth} />
              <InfoRow
                label="Blood Group"
                value={
                  profile.bloodGroup
                    ? BLOOD_GROUP_LABELS[profile.bloodGroup]
                    : null
                }
              />
            </>
          ) : (
            <div className="py-3">
              <p className="text-sm text-gray-600">
                Your profile details aren&apos;t available yet.
              </p>
              <Link
                to={ROUTES.patientProfile}
                className="mt-2 inline-flex min-h-10 items-center rounded-lg px-2 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50"
              >
                View profile
              </Link>
            </div>
          )}
        </DashboardCard>

        <DashboardCard
          title="Address"
          icon={<MapPin size={18} />}
          to={ROUTES.patientAddress}
          isLoading={addressLoading}
        >
          {addressHasError && !address ? (
            <div className="py-3" role="alert">
              <p className="text-sm text-red-700">
                We couldn&apos;t load your saved address.
              </p>
              <button
                type="button"
                onClick={() => void refetchAddress()}
                className="mt-2 inline-flex min-h-10 items-center rounded-lg px-2 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50"
              >
                Try again
              </button>
            </div>
          ) : address ? (
            <>
              <InfoRow label="Address" value={address.addressLine} />
              <InfoRow label="City" value={address.city} />
              <InfoRow label="State" value={address.state} />
              <InfoRow label="PIN Code" value={address.pinCode} />
              <InfoRow label="Country" value={address.country} />
            </>
          ) : (
            <div className="flex flex-col items-start gap-3 py-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-500">
                <MapPin size={20} aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  No address saved yet
                </p>
                <p className="mt-1 text-sm text-gray-600">
                  Add an address to keep your contact details up to date.
                </p>
              </div>
              <Link
                to={ROUTES.patientAddress}
                className="inline-flex min-h-10 items-center rounded-lg bg-blue-50 px-3 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-100"
              >
                Add address
              </Link>
            </div>
          )}
        </DashboardCard>
      </div>

      <Link
        to={ROUTES.patientAppointments}
        className="group flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-4 transition-colors hover:bg-gray-50 focus-visible:outline-blue-700 sm:flex-row sm:items-center sm:justify-between sm:p-5"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
            <CalendarDays size={20} aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">
              Your appointments
            </p>
            <p className="mt-1 text-sm text-gray-600">
              Review upcoming visits and appointment history
            </p>
          </div>
        </div>
        <span className="inline-flex min-h-10 shrink-0 items-center justify-between gap-2 rounded-lg bg-blue-50 px-3 text-sm font-medium text-blue-700 transition-colors group-hover:bg-blue-100 sm:justify-center">
          View appointments
          <ArrowRight size={16} aria-hidden="true" />
        </span>
      </Link>
    </div>
  );
};

export default PatientDashboard;
