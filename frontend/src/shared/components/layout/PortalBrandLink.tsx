import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Stethoscope } from "lucide-react";
import { ROUTES } from "../../../routes/routePaths";

interface PortalBrandLinkProps {
  subtitle?: string;
  showShield?: boolean;
  className?: string;
}

const PortalBrandLink: React.FC<PortalBrandLinkProps> = ({
  subtitle,
  showShield = false,
  className = "",
}) => {
  return (
    <Link
      to={ROUTES.home}
      className={`flex items-center gap-3 border-b border-gray-200 px-5 py-5 ${className}`}
    >
      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-blue-700">
        <Stethoscope size={16} />
      </div>
      <div>
        <span className="text-lg font-semibold text-gray-900">Medigo</span>
        {subtitle ? (
          <div className="flex items-center gap-1 mt-0.5">
            {showShield ? (
              <ShieldCheck size={10} className="text-blue-700" />
            ) : null}
            <p className="text-[10px] font-semibold uppercase leading-none tracking-wide text-blue-700">
              {subtitle}
            </p>
          </div>
        ) : null}
      </div>
    </Link>
  );
};

export default PortalBrandLink;
