import React, { useState } from "react";
import { X, Check } from "lucide-react";
import { FormError } from "../../../../shared/components/ui/FormError";
import { FieldErrorMessage } from "../../../../shared/components/ui/FieldErrorMessage";
import Spinner from "../../../../shared/components/ui/Spinner";
import {
  CLINIC_TYPE_LABELS,
  type CreateClinicRequest,
} from "../../types/doctor-clinic.types";

const CLINIC_TYPES = [
  "IN_PERSON",
  "ONLINE",
  "PRIVATE_CLINIC",
  "HOSPITAL",
  "CLINIC",
] as const;

export const EMPTY_CLINIC_FORM: CreateClinicRequest = {
  name: "",
  type: "IN_PERSON",
  consultationFees: "" as unknown as number, // empty so placeholder shows; cast satisfies TS type
  consultationDurationMinutes: 30,
  contactNumber: "",
  addressLine: "",
  city: "",
  state: "",
  pincode: "",
  country: "India",
};

const inputCls =
  "w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-900 " +
  "placeholder:text-gray-400 outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20";

const selectCls =
  "w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-900 " +
  "outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20";

const labelCls = "mb-1.5 block text-sm font-medium text-gray-700";

interface ClinicFormProps {
  title: string;
  initial?: CreateClinicRequest;
  onSave: (data: CreateClinicRequest) => void;
  onCancel: () => void;
  isPending: boolean;
  formError: string | null;
  fieldErrors: Record<string, string>;
}

const ClinicForm: React.FC<ClinicFormProps> = ({
  title,
  initial = EMPTY_CLINIC_FORM,
  onSave,
  onCancel,
  isPending,
  formError,
  fieldErrors,
}) => {
  const [form, setForm] = useState<CreateClinicRequest>(initial);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    const isNumeric =
      name === "consultationFees" || name === "consultationDurationMinutes";
    setForm((prev) => ({
      ...prev,
      // Preserve empty string when user clears field — Number('') === 0 re-introduces zero-prefix bug
      [name]: isNumeric
        ? value === ""
          ? ("" as unknown as number)
          : Number(value)
        : value,
    }));
  };

  return (
    <section className="rounded-lg border border-gray-200 bg-white p-5 sm:p-6">
      <h2 className="mb-4 text-base font-semibold text-gray-900">{title}</h2>
      <FormError error={formError} className="mb-4" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Clinic Name — full width */}
        <div className="sm:col-span-2">
          <label htmlFor="clinic-name" className={labelCls}>
            Clinic Name <span className="text-red-700">*</span>
          </label>
          <input
            id="clinic-name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. GreenLife Health Center"
            className={inputCls}
          />
          <FieldErrorMessage message={fieldErrors.name} />
        </div>

        {/* Clinic Type */}
        <div>
          <label htmlFor="clinic-type" className={labelCls}>
            Clinic Type <span className="text-red-700">*</span>
          </label>
          <select
            id="clinic-type"
            name="type"
            value={form.type}
            onChange={handleChange}
            className={selectCls}
          >
            {CLINIC_TYPES.map((t) => (
              <option key={t} value={t} className="bg-white text-gray-900">
                {CLINIC_TYPE_LABELS[t] || t}
              </option>
            ))}
          </select>
          <FieldErrorMessage message={fieldErrors.type} />
        </div>

        {/* Contact Number */}
        <div>
          <label htmlFor="clinic-contact-number" className={labelCls}>
            Contact Number
          </label>
          <input
            id="clinic-contact-number"
            name="contactNumber"
            value={form.contactNumber ?? ""}
            onChange={handleChange}
            placeholder="10-digit number"
            className={inputCls}
          />
          <FieldErrorMessage message={fieldErrors.contactNumber} />
        </div>

        {/* Consultation Fees */}
        <div>
          <label htmlFor="clinic-consultation-fees" className={labelCls}>
            Consultation Fees (₹) <span className="text-red-700">*</span>
          </label>
          <input
            id="clinic-consultation-fees"
            name="consultationFees"
            type="number"
            min={1}
            value={form.consultationFees}
            onChange={handleChange}
            placeholder="500"
            className={inputCls}
          />
          <FieldErrorMessage message={fieldErrors.consultationFees} />
        </div>

        {/* Duration */}
        <div>
          <label
            htmlFor="clinic-consultation-duration"
            className={labelCls}
          >
            Duration (minutes) <span className="text-red-700">*</span>
          </label>
          <input
            id="clinic-consultation-duration"
            name="consultationDurationMinutes"
            type="number"
            min={10}
            max={120}
            value={form.consultationDurationMinutes}
            onChange={handleChange}
            className={inputCls}
          />
          <FieldErrorMessage
            message={fieldErrors.consultationDurationMinutes}
          />
        </div>

        {/* Address Line — full width */}
        <div className="sm:col-span-2">
          <label htmlFor="clinic-address-line" className={labelCls}>
            Address Line <span className="text-red-700">*</span>
          </label>
          <input
            id="clinic-address-line"
            name="addressLine"
            value={form.addressLine}
            onChange={handleChange}
            placeholder="Street, Building, Area"
            className={inputCls}
          />
          <FieldErrorMessage message={fieldErrors.addressLine} />
        </div>

        {/* City */}
        <div>
          <label htmlFor="clinic-city" className={labelCls}>
            City <span className="text-red-700">*</span>
          </label>
          <input
            id="clinic-city"
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="City"
            className={inputCls}
          />
          <FieldErrorMessage message={fieldErrors.city} />
        </div>

        {/* State */}
        <div>
          <label htmlFor="clinic-state" className={labelCls}>
            State <span className="text-red-700">*</span>
          </label>
          <input
            id="clinic-state"
            name="state"
            value={form.state}
            onChange={handleChange}
            placeholder="State"
            className={inputCls}
          />
          <FieldErrorMessage message={fieldErrors.state} />
        </div>

        {/* PIN Code */}
        <div>
          <label htmlFor="clinic-pincode" className={labelCls}>
            PIN Code <span className="text-red-700">*</span>
          </label>
          <input
            id="clinic-pincode"
            name="pincode"
            value={form.pincode}
            onChange={handleChange}
            placeholder="6-digit PIN"
            maxLength={6}
            className={inputCls}
          />
          <FieldErrorMessage message={fieldErrors.pincode} />
        </div>

        {/* Country */}
        <div>
          <label htmlFor="clinic-country" className={labelCls}>
            Country
          </label>
          <input
            id="clinic-country"
            name="country"
            value={form.country ?? ""}
            onChange={handleChange}
            placeholder="Country"
            className={inputCls}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 flex gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex min-h-11 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
        >
          <X size={14} /> Cancel
        </button>
        <button
          type="button"
          onClick={() => onSave(form)}
          disabled={isPending}
          className="flex min-h-11 items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? <Spinner size="sm" /> : <Check size={14} />}
          Save Clinic
        </button>
      </div>
    </section>
  );
};

export default ClinicForm;
