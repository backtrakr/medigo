import { AlertTriangle, Building2, Plus, X } from "lucide-react";
import React, { useState } from "react";
import { toast } from "sonner";
import Spinner from "../../../shared/components/ui/Spinner";
import { AppError } from "../../../shared/utils/errorParser";
import ClinicCard from "../components/clinic/ClinicCard";
import ClinicForm from "../components/clinic/ClinicForm";
import {
    useAddClinic,
    useDeleteClinic,
    useDoctorClinics,
    useUpdateClinic,
} from "../hooks/useDoctorClinics";
import {
    type ClinicResponse,
    type CreateClinicRequest,
    type UpdateClinicRequest,
} from "../types/doctor-clinic.types";

type PageMode = "view" | "create" | { editId: string };

const DoctorClinicsPage: React.FC = () => {
  const { data: clinicsRes, isLoading } = useDoctorClinics();
  const { mutate: addClinic, isPending: isAdding } = useAddClinic();
  const { mutate: updateClinic, isPending: isUpdating } = useUpdateClinic();
  const { mutate: deleteClinic, isPending: isDeleting } = useDeleteClinic();

  const clinics: ClinicResponse[] = clinicsRes?.data ?? [];

  const [mode, setMode] = useState<PageMode>("view");
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteTargetClinic, setDeleteTargetClinic] =
    useState<ClinicResponse | null>(null);

  const resetFormState = () => {
    setFormError(null);
    setFieldErrors({});
  };

  const handleCancel = () => {
    resetFormState();
    setMode("view");
  };

  const handleCreate = (data: CreateClinicRequest) => {
    resetFormState();
    addClinic(data, {
      onSuccess: () => {
        toast.success("Clinic added successfully");
        setMode("view");
      },
      onError: (err: AppError) => {
        if (err.isValidation) setFieldErrors(err.toFieldErrorMap());
        else setFormError(err.message);
      },
    });
  };

  const handleUpdate = (clinicId: string, data: CreateClinicRequest) => {
    resetFormState();

    // Strip empty strings and undefined — zero is intentionally excluded
    // (consultationFees cannot be 0 by business rule)
    const payload = Object.fromEntries(
      Object.entries(data).filter(
        ([, v]) => v !== "" && v !== undefined && v !== 0,
      ),
    ) as UpdateClinicRequest;

    updateClinic(
      { clinicId, data: payload },
      {
        onSuccess: () => {
          toast.success("Clinic updated successfully");
          setMode("view");
        },
        onError: (err: AppError) => {
          if (err.isValidation) setFieldErrors(err.toFieldErrorMap());
          else setFormError(err.message);
        },
      },
    );
  };

  const handleDeleteRequest = (clinic: ClinicResponse) => {
    setDeleteTargetClinic(clinic);
  };

  const handleDeleteCancel = () => {
    if (isDeleting && deletingId === deleteTargetClinic?.id) return;
    setDeleteTargetClinic(null);
  };

  const handleDeleteConfirm = () => {
    if (!deleteTargetClinic) return;

    const clinicId = deleteTargetClinic.id;
    setDeletingId(clinicId);
    deleteClinic(clinicId, {
      onSuccess: () => {
        toast.success("Clinic removed");
        setDeletingId(null);
        setDeleteTargetClinic(null);
      },
      onError: (err: AppError) => {
        toast.error(err.message);
        setDeletingId(null);
        setDeleteTargetClinic(null);
      },
    });
  };

  const editingClinic =
    typeof mode === "object" ? clinics.find((c) => c.id === mode.editId) : null;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-48">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
            Clinics
          </h1>
          <p className="mt-1 text-sm text-gray-700">
            Manage your clinic locations
          </p>
        </div>
        {mode === "view" && (
          <button
            type="button"
            onClick={() => setMode("create")}
            className="flex min-h-11 items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800"
          >
            <Plus size={16} aria-hidden="true" />
            Add Clinic
          </button>
        )}
      </div>

      {/* Create form */}
      {mode === "create" && (
        <ClinicForm
          title="Add New Clinic"
          onSave={handleCreate}
          onCancel={handleCancel}
          isPending={isAdding}
          formError={formError}
          fieldErrors={fieldErrors}
        />
      )}

      {/* Edit form */}
      {typeof mode === "object" && editingClinic && (
        <ClinicForm
          title={`Edit — ${editingClinic.name}`}
          initial={{
            name: editingClinic.name,
            type: editingClinic.type,
            consultationFees: editingClinic.consultationFees,
            consultationDurationMinutes:
              editingClinic.consultationDurationMinutes,
            contactNumber: editingClinic.contactNumber ?? "",
            addressLine: editingClinic.addressLine,
            city: editingClinic.city,
            state: editingClinic.state,
            pincode: editingClinic.pincode,
            country: editingClinic.country,
          }}
          onSave={(data) => handleUpdate(editingClinic.id, data)}
          onCancel={handleCancel}
          isPending={isUpdating}
          formError={formError}
          fieldErrors={fieldErrors}
        />
      )}

      {/* Empty state */}
      {clinics.length === 0 && mode === "view" && (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-gray-200 bg-white py-14">
          <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-gray-100 text-gray-700">
            <Building2 size={24} />
          </div>
          <p className="text-sm text-gray-700">No clinics added yet</p>
          <button
            type="button"
            onClick={() => setMode("create")}
            className="flex min-h-11 items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800"
          >
            <Plus size={16} aria-hidden="true" />
            Add Your First Clinic
          </button>
        </div>
      )}

      {/* Clinics list — hide card being edited to avoid showing stale data */}
      <div className="space-y-4">
        {clinics.map((clinic) => {
          const isBeingEdited =
            typeof mode === "object" && mode.editId === clinic.id;
          if (isBeingEdited) return null;

          return (
            <ClinicCard
              key={clinic.id}
              clinic={clinic}
              onEdit={() => {
                resetFormState();
                setMode({ editId: clinic.id });
              }}
              onDelete={() => handleDeleteRequest(clinic)}
              isDeleting={isDeleting && deletingId === clinic.id}
            />
          );
        })}
      </div>

      {deleteTargetClinic && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="remove-clinic-title"
            aria-describedby="remove-clinic-description"
            className="w-full max-w-md rounded-lg border border-gray-200 bg-white shadow-xl"
          >
            <div className="flex items-start gap-3 px-5 pb-3 pt-5 sm:px-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-700">
                <AlertTriangle size={18} aria-hidden="true" />
              </div>
              <div>
                <h3
                  id="remove-clinic-title"
                  className="text-base font-semibold text-gray-900"
                >
                  Remove {deleteTargetClinic.name}?
                </h3>
                <p
                  id="remove-clinic-description"
                  className="mt-1 text-sm text-gray-700"
                >
                  This action cannot be undone.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDeleteCancel}
                aria-label="Close confirmation"
                disabled={isDeleting && deletingId === deleteTargetClinic.id}
                className="ml-auto inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col-reverse gap-2 border-t border-gray-100 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
              <button
                type="button"
                onClick={handleDeleteCancel}
                disabled={isDeleting && deletingId === deleteTargetClinic.id}
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                No, Keep It
              </button>
              <button
                type="button"
                onClick={handleDeleteConfirm}
                disabled={isDeleting && deletingId === deleteTargetClinic.id}
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Yes, Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorClinicsPage;
