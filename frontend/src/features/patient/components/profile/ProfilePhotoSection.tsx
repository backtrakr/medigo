import { useRef } from "react";
import { Camera, Trash2, UserCircle } from "lucide-react";
import Spinner from "../../../../shared/components/ui/Spinner";

interface ProfilePhotoSectionProps {
  profilePhotoUrl?: string | null;
  isUploading: boolean;
  isRemoving: boolean;
  onPhotoChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemovePhoto: () => void;
}

const buttonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50";

const ProfilePhotoSection = ({
  profilePhotoUrl,
  isUploading,
  isRemoving,
  onPhotoChange,
  onRemovePhoto,
}: ProfilePhotoSectionProps) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const isBusy = isUploading || isRemoving;

  return (
    <section className="rounded-lg border border-gray-200 bg-white px-5 py-5 sm:px-6 sm:py-6">
      <h2 className="mb-4 text-base font-medium text-gray-900">Profile Photo</h2>

      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
        <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gray-200 bg-gray-100">
          {profilePhotoUrl ? (
            <img
              src={profilePhotoUrl}
              alt="Profile"
              className="h-full w-full object-cover"
            />
          ) : (
            <UserCircle size={48} className="text-gray-400" />
          )}

          {isBusy && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-900/60">
              <Spinner size="sm" />
            </div>
          )}
        </div>

        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={isUploading}
            className={`${buttonClass} border-blue-200 bg-white text-blue-700 hover:bg-blue-50`}
          >
            <Camera size={16} />
            {profilePhotoUrl ? "Change Photo" : "Upload Photo"}
          </button>

          {profilePhotoUrl && (
            <button
              type="button"
              onClick={onRemovePhoto}
              disabled={isRemoving}
              className={`${buttonClass} profile-photo-remove border-red-200 bg-white text-red-700 hover:border-red-300 hover:bg-red-50`}
            >
              <Trash2 size={16} />
              Remove Photo
            </button>
          )}
        </div>

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={onPhotoChange}
        />
      </div>

      <p className="mt-4 text-sm text-gray-600">
        Accepted: JPG, PNG, WEBP. Max 5MB.
      </p>
    </section>
  );
};

export default ProfilePhotoSection;
