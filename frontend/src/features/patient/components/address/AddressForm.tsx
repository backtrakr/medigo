import React from "react";
import { FormError } from "../../../../shared/components/ui/FormError";
import { FieldErrorMessage } from "../../../../shared/components/ui/FieldErrorMessage";
import type { AddressRequest } from "../../types/patient-address.types";

const inputClassName =
  "w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20";
const labelClassName = "block text-sm font-medium text-gray-700";

interface AddressFormProps {
  form: AddressRequest;
  fieldErrors: Record<string, string>;
  formError: string | null;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const AddressForm: React.FC<AddressFormProps> = ({
  form,
  fieldErrors,
  formError,
  onChange,
}) => {
  return (
    <div className="max-w-3xl space-y-5">
      <FormError error={formError} />

      <div className="space-y-1.5">
        <label htmlFor="patient-address-line" className={labelClassName}>
          Address line <span className="text-red-700">*</span>
        </label>
        <input
          id="patient-address-line"
          name="addressLine"
          value={form.addressLine}
          onChange={onChange}
          placeholder="Street, building, area"
          aria-required="true"
          aria-invalid={Boolean(fieldErrors.addressLine)}
          aria-describedby={
            fieldErrors.addressLine ? "patient-address-line-error" : undefined
          }
          className={inputClassName}
        />
        <FieldErrorMessage
          id="patient-address-line-error"
          message={fieldErrors.addressLine}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="patient-address-city" className={labelClassName}>
            City <span className="text-red-700">*</span>
          </label>
          <input
            id="patient-address-city"
            name="city"
            value={form.city}
            onChange={onChange}
            placeholder="City"
            aria-required="true"
            aria-invalid={Boolean(fieldErrors.city)}
            aria-describedby={
              fieldErrors.city ? "patient-address-city-error" : undefined
            }
            className={inputClassName}
          />
          <FieldErrorMessage
            id="patient-address-city-error"
            message={fieldErrors.city}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="patient-address-state" className={labelClassName}>
            State <span className="text-red-700">*</span>
          </label>
          <input
            id="patient-address-state"
            name="state"
            value={form.state}
            onChange={onChange}
            placeholder="State"
            aria-required="true"
            aria-invalid={Boolean(fieldErrors.state)}
            aria-describedby={
              fieldErrors.state ? "patient-address-state-error" : undefined
            }
            className={inputClassName}
          />
          <FieldErrorMessage
            id="patient-address-state-error"
            message={fieldErrors.state}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="patient-address-pin" className={labelClassName}>
            PIN code <span className="text-red-700">*</span>
          </label>
          <input
            id="patient-address-pin"
            name="pinCode"
            value={form.pinCode}
            onChange={onChange}
            placeholder="6-digit PIN"
            maxLength={6}
            aria-required="true"
            aria-invalid={Boolean(fieldErrors.pinCode)}
            aria-describedby={
              fieldErrors.pinCode ? "patient-address-pin-error" : undefined
            }
            className={inputClassName}
          />
          <FieldErrorMessage
            id="patient-address-pin-error"
            message={fieldErrors.pinCode}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="patient-address-country" className={labelClassName}>
            Country <span className="text-red-700">*</span>
          </label>
          <input
            id="patient-address-country"
            name="country"
            value={form.country}
            onChange={onChange}
            placeholder="Country"
            aria-required="true"
            aria-invalid={Boolean(fieldErrors.country)}
            aria-describedby={
              fieldErrors.country
                ? "patient-address-country-error"
                : undefined
            }
            className={inputClassName}
          />
          <FieldErrorMessage
            id="patient-address-country-error"
            message={fieldErrors.country}
          />
        </div>
      </div>
    </div>
  );
};
