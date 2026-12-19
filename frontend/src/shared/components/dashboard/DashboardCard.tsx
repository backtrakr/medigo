import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Spinner from "../ui/Spinner";

interface DashboardCardProps {
  title: string;
  icon: React.ReactNode;
  to: string;
  children: React.ReactNode;
  isLoading?: boolean;
}

const DashboardCard: React.FC<DashboardCardProps> = ({
  title,
  icon,
  to,
  children,
  isLoading,
}) => (
  <section className="overflow-hidden rounded-lg border border-gray-200 bg-white px-5 py-4 sm:px-6">
    <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-4">
      <div className="flex items-center gap-3">
        <div className="text-blue-700">{icon}</div>
        <h2 className="text-base font-medium text-gray-900">{title}</h2>
      </div>
      <Link
        to={to}
        className="flex min-h-10 items-center gap-1 rounded-lg px-2 text-xs font-medium text-blue-700 transition-colors hover:bg-blue-50 focus-visible:outline-blue-700"
      >
        Manage
        <ArrowRight size={13} />
      </Link>
    </div>

    <div className="pt-3">
      {isLoading ? (
        <div className="flex justify-center py-6">
          <Spinner size="sm" />
        </div>
      ) : (
        children
      )}
    </div>
  </section>
);

export default DashboardCard;
