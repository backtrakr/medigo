import React from "react";
import { UserCircle } from "lucide-react";
import Spinner from "../ui/Spinner";

interface HeroStripProps {
  name: string | null | undefined;
  subtitle?: string | null;
  profilePhotoUrl?: string | null;
  isLoading: boolean;
}

const HeroStrip: React.FC<HeroStripProps> = ({
  name,
  subtitle,
  profilePhotoUrl,
  isLoading,
}) => (
  <div className="flex items-center gap-4 border-b border-gray-200 py-5">
    {profilePhotoUrl ? (
      <img
        src={profilePhotoUrl}
        alt="Profile"
        className="h-14 w-14 rounded-full border border-gray-200 object-cover"
      />
    ) : (
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
        <UserCircle size={32} className="text-gray-500" />
      </div>
    )}

    <div>
      {isLoading ? (
        <Spinner size="sm" />
      ) : (
        <>
          <p className="text-lg font-semibold tracking-tight text-gray-900">{name || "—"}</p>
          {subtitle && (
            <p className="text-gray-400 text-sm mt-0.5 tabular-nums">{subtitle}</p>
          )}
        </>
      )}
    </div>
  </div>
);

export default HeroStrip;
