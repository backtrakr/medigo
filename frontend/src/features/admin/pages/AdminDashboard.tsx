import React from "react";
import { ShieldCheck } from "lucide-react";
import { useOverview } from "../hooks/useAdmin";
import OverviewCards from "../components/OverviewCards";
import PendingDoctorTable from "../components/PendingDoctorTable";

const AdminDashboard: React.FC = () => {
  const { data: overviewRes, isLoading: overviewLoading } = useOverview();
  const overview = overviewRes?.data;

  return (
    <div className="space-y-8">
      {/* Page header */}
      <header className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-100 bg-blue-50">
          <ShieldCheck size={20} className="text-blue-700" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">Admin Dashboard</h1>
          <p className="mt-0.5 text-sm text-gray-600">
            Platform overview and verification management
          </p>
        </div>
      </header>

      {/* Overview stats */}
      {overviewLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-28 animate-pulse rounded-lg border border-gray-200 bg-white"
            />
          ))}
        </div>
      ) : overview ? (
        <OverviewCards data={overview} />
      ) : null}

      {/* Divider */}
      <div className="h-px bg-gray-200" />

      {/* Pending verification table */}
      <section>
        <PendingDoctorTable />
      </section>
    </div>
  );
};

export default AdminDashboard;
