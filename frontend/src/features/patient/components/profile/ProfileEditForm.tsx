import React from "react";
import { FieldErrorMessage } from "../../../../shared/components/ui/FieldErrorMessage";
import {
  BLOOD_GROUP_LABELS,
  GENDER_LABELS,
  type BloodGroup,
  type Gender,
  type UpdateProfileRequest,
} from "../../types/patient.types";

interface ProfileEditFormProps {
  form: UpdateProfileRequest;
  fieldErrors: Record<string, string>;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => void;
}

const ProfileEditForm: React.FC<ProfileEditFormProps> = ({
  form,
  fieldErrors,
  onChange,
}) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {/* First Name */}
      <div>
        <label htmlFor="patient-profile-first-name" className="mb-1.5 block text-sm font-medium text-gray-700">
          First Name
        </label>
        <input
          name="firstName"
          id="patient-profile-first-name"
          value={form.firstName ?? ""}
          onChange={onChange}
          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
        />
        <FieldErrorMessage message={fieldErrors.firstName} />
      </div>

      {/* Last Name */}
      <div>
        <label htmlFor="patient-profile-last-name" className="mb-1.5 block text-sm font-medium text-gray-700">
          Last Name
        </label>
        <input
          name="lastName"
          id="patient-profile-last-name"
          value={form.lastName ?? ""}
          onChange={onChange}
          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
        />
        <FieldErrorMessage message={fieldErrors.lastName} />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="patient-profile-email" className="mb-1.5 block text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          name="email"
          id="patient-profile-email"
          type="email"
          value={form.email ?? ""}
          onChange={onChange}
          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
        />
        <FieldErrorMessage message={fieldErrors.email} />
      </div>

      {/* Date of Birth */}
      <div>
        <label htmlFor="patient-profile-date-of-birth" className="mb-1.5 block text-sm font-medium text-gray-700">
          Date of Birth
        </label>
        <input
          name="dateOfBirth"
          id="patient-profile-date-of-birth"
          type="date"
          value={form.dateOfBirth ?? ""}
          onChange={onChange}
          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-900 outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
        />
        <FieldErrorMessage message={fieldErrors.dateOfBirth} />
      </div>

      {/* Gender */}
      <div>
        <label htmlFor="patient-profile-gender" className="mb-1.5 block text-sm font-medium text-gray-700">
          Gender
        </label>
        <select
          name="gender"
          id="patient-profile-gender"
          value={form.gender ?? ""}
          onChange={onChange}
          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-900 outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
        >
          <option value="">
            Select gender
          </option>
          {(Object.keys(GENDER_LABELS) as Gender[]).map((g) => (
            <option key={g} value={g}>
              {GENDER_LABELS[g]}
            </option>
          ))}
        </select>
        <FieldErrorMessage message={fieldErrors.gender} />
      </div>

      {/* Blood Group */}
      <div>
        <label htmlFor="patient-profile-blood-group" className="mb-1.5 block text-sm font-medium text-gray-700">
          Blood Group
        </label>
        <select
          name="bloodGroup"
          id="patient-profile-blood-group"
          value={form.bloodGroup ?? ""}
          onChange={onChange}
          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-900 outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
        >
          <option value="">
            Select blood group
          </option>
          {(Object.keys(BLOOD_GROUP_LABELS) as BloodGroup[]).map((bg) => (
            <option key={bg} value={bg}>
              {BLOOD_GROUP_LABELS[bg]}
            </option>
          ))}
        </select>
        <FieldErrorMessage message={fieldErrors.bloodGroup} />
      </div>
    </div>
  );
};

export default ProfileEditForm;
