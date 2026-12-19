import React, { useState } from "react";
import { AlertTriangle, X } from "lucide-react";
import {
  usePatientAddress,
  useCreateAddress,
  useUpdateAddress,
  useDeleteAddress,
} from "../hooks/usePatientAddress";
import Spinner from "../../../shared/components/ui/Spinner";
import { AddressHeader } from "../components/address/AddressHeader";
import { AddressForm } from "../components/address/AddressForm";
import { AddressDisplay } from "../components/address/AddressDisplay";
import { AddressEmpty } from "../components/address/AddressEmpty";
import type { AddressRequest } from "../types/patient-address.types";
import { AppError } from "../../../shared/utils/errorParser";
import { toast } from "sonner";

const EMPTY_ADDRESS: AddressRequest = {
  addressLine: "",
  city: "",
  state: "",
  pinCode: "",
  country: "",
};

const PatientAddressPage: React.FC = () => {
  const { data: addressRes, isLoading } = usePatientAddress();
  const { mutate: createAddress, isPending: isCreating } = useCreateAddress();
  const { mutate: updateAddress, isPending: isUpdating } = useUpdateAddress();
  const { mutate: deleteAddress, isPending: isDeleting } = useDeleteAddress();

  const address = addressRes?.data ?? null;
  const hasAddress = !!address;

  const [mode, setMode] = useState<"view" | "edit" | "create">("view");
  const [form, setForm] = useState<AddressRequest>(EMPTY_ADDRESS);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) setFieldErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = (): boolean => {
    const errors: Record<string, string> = {};
    if (!form.addressLine.trim())
      errors.addressLine = "Address line is required";
    if (!form.city.trim()) errors.city = "City is required";
    if (!form.state.trim()) errors.state = "State is required";
    if (!form.pinCode.trim()) errors.pinCode = "PIN code is required";
    if (!form.country.trim()) errors.country = "Country is required";
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSave = () => {
    setFormError(null);
    if (!validate()) return;

    const onSuccess = () => {
      toast.success(hasAddress ? "Address updated" : "Address saved");
      setMode("view");
    };
    const onError = (err: AppError) => {
      if (err.isValidation) setFieldErrors(err.toFieldErrorMap());
      else setFormError(err.message);
    };

    if (mode === "create") {
      createAddress(form, { onSuccess, onError });
    } else {
      updateAddress(form, { onSuccess, onError });
    }
  };

  const handleDeleteRequest = () => {
    setShowDeleteDialog(true);
  };

  const handleDeleteCancel = () => {
    if (isDeleting) return;
    setShowDeleteDialog(false);
  };

  const handleDeleteConfirm = () => {
    deleteAddress(undefined, {
      onSuccess: () => {
        toast.success("Address removed");
        setForm(EMPTY_ADDRESS);
        setMode("view");
        setShowDeleteDialog(false);
      },
      onError: (err: AppError) => {
        toast.error(err.message);
        setShowDeleteDialog(false);
      },
    });
  };

  const handleEdit = () => {
    if (address) {
      setForm({
        addressLine: address.addressLine,
        city: address.city,
        state: address.state,
        pinCode: address.pinCode,
        country: address.country,
      });
    }
    setMode("edit");
  };

  const handleAdd = () => {
    setForm(EMPTY_ADDRESS);
    setMode("create");
  };

  const handleCancel = () => {
    setFormError(null);
    setFieldErrors({});
    if (address) {
      setForm({
        addressLine: address.addressLine,
        city: address.city,
        state: address.state,
        pinCode: address.pinCode,
        country: address.country,
      });
    } else {
      setForm(EMPTY_ADDRESS);
    }
    setMode("view");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-48">
        <Spinner size="lg" />
      </div>
    );
  }

  const isPending = isCreating || isUpdating;
  const isFormMode = mode === "edit" || mode === "create";

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <AddressHeader
        hasAddress={hasAddress}
        isFormMode={isFormMode}
        isPending={isPending}
        onEdit={handleEdit}
        onCancel={handleCancel}
        onSave={handleSave}
      />

      <section className="rounded-lg border border-gray-200 bg-white p-5 sm:p-6">
        {!hasAddress && !isFormMode && (
          <AddressEmpty onAdd={handleAdd} />
        )}

        {isFormMode && (
          <AddressForm
            form={form}
            fieldErrors={fieldErrors}
            formError={formError}
            onChange={handleChange}
          />
        )}

        {hasAddress && !isFormMode && address && (
          <AddressDisplay
            address={address}
            isDeleting={isDeleting}
            onDelete={handleDeleteRequest}
          />
        )}
      </section>

      {showDeleteDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="remove-address-title"
            aria-describedby="remove-address-description"
            className="w-full max-w-md rounded-lg border border-gray-200 bg-white shadow-xl"
          >
            <div className="flex items-start gap-3 px-5 pb-3 pt-5 sm:px-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-700">
                <AlertTriangle size={18} aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="remove-address-title"
                  className="text-base font-semibold text-gray-900"
                >
                  Remove Saved Address?
                </h2>
                <p
                  id="remove-address-description"
                  className="mt-1 text-sm text-gray-600"
                >
                  This action cannot be undone.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDeleteCancel}
                aria-label="Close confirmation"
                disabled={isDeleting}
                className="ml-auto inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col-reverse gap-2 border-t border-gray-100 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
              <button
                type="button"
                onClick={handleDeleteCancel}
                disabled={isDeleting}
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                No, Keep It
              </button>
              <button
                type="button"
                onClick={handleDeleteConfirm}
                disabled={isDeleting}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isDeleting && <Spinner size="sm" />}
                {isDeleting ? "Removing..." : "Remove address"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientAddressPage;
