import React from "react";
import { Edit, Save, X } from "lucide-react";

interface AddressHeaderProps {
  hasAddress: boolean;
  isFormMode: boolean;
  isPending: boolean;
  onEdit: () => void;
  onCancel: () => void;
  onSave: () => void;
}

export const AddressHeader: React.FC<AddressHeaderProps> = ({
  hasAddress,
  isFormMode,
  isPending,
  onEdit,
  onCancel,
  onSave,
}) => {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
          {isFormMode
            ? hasAddress
              ? "Edit Address"
              : "Add Address"
            : "My Address"}
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          {isFormMode
            ? "Enter the address details for your account."
            : "View and manage your saved address."}
        </p>
      </div>

      <div className="flex items-center gap-2">
        {!isFormMode && hasAddress && (
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            <Edit size={16} />
            Edit address
          </button>
        )}
        {isFormMode && (
          <>
            <button
              type="button"
              onClick={onCancel}
              disabled={isPending}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <X size={16} />
              Cancel
            </button>
            <button
              type="button"
              onClick={onSave}
              disabled={isPending}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save size={16} />
              {isPending ? "Saving..." : "Save"}
            </button>
          </>
        )}
      </div>
    </header>
  );
};
