import React from "react";
import { MapPin, Trash2 } from "lucide-react";
import Spinner from "../../../../shared/components/ui/Spinner";
import type { AddressResponse } from "../../types/patient-address.types";

interface AddressDisplayProps {
  address: AddressResponse;
  isDeleting: boolean;
  onDelete: () => void;
}

export const AddressDisplay: React.FC<AddressDisplayProps> = ({
  address,
  isDeleting,
  onDelete,
}) => {
  return (
    <div className="space-y-4">
      {/* Address display */}
      <div className="flex items-start gap-4 rounded-lg border border-blue-100 bg-blue-50 p-4 sm:p-5">
        <MapPin
          size={20}
          className="mt-0.5 shrink-0 text-blue-700"
          aria-hidden="true"
        />
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900">
            {address.addressLine}
          </p>
          <p className="mt-1 text-sm text-gray-700">
            {address.city}, {address.state} · {address.pinCode}
          </p>
          <p className="text-sm text-gray-700">{address.country}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onDelete}
        disabled={isDeleting}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-medium text-red-700 transition-colors hover:border-red-300 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isDeleting ? <Spinner size="sm" /> : <Trash2 size={16} />}
        Remove Address
      </button>
    </div>
  );
};
