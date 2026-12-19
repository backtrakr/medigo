import React from "react";
import { Pencil, X, Check } from "lucide-react";
import Spinner from "../../../../shared/components/ui/Spinner";

interface ProfileHeaderProps {
  isEditing: boolean;
  isUpdating: boolean;
  onEdit: () => void;
  onCancel: () => void;
  onSave: () => void;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  isEditing,
  isUpdating,
  onEdit,
  onCancel,
  onSave,
}) => {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
          Profile
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Manage your personal information
        </p>
      </div>
      {!isEditing ? (
        <button
          onClick={onEdit}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800"
        >
          <Pencil size={16} />
          Edit Profile
        </button>
      ) : (
        <div className="flex flex-wrap gap-2">
          <button
            onClick={onCancel}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            <X size={16} />
            Cancel
          </button>
          <button
            onClick={onSave}
            disabled={isUpdating}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isUpdating ? <Spinner size="sm" /> : <Check size={16} />}
            Save
          </button>
        </div>
      )}
    </header>
  );
};

export default ProfileHeader;
