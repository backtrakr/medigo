import React from "react";
import { MapPin, Plus } from "lucide-react";

interface AddressEmptyProps {
  onAdd: () => void;
}

export const AddressEmpty: React.FC<AddressEmptyProps> = ({ onAdd }) => {
  return (
    <div className="flex flex-col items-center px-4 py-10 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100 text-gray-500">
        <MapPin size={22} aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-base font-medium text-gray-900">
        No address saved yet
      </h2>
      <p className="mt-1 max-w-sm text-sm text-gray-600">
        Add your address so your details are ready when you need them.
      </p>
      <button
        type="button"
        onClick={onAdd}
        className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
      >
        <Plus size={16} />
        Add Address
      </button>
    </div>
  );
};
