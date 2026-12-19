import React from "react";
import { Outlet } from "react-router-dom";
import { LayoutDashboard } from "lucide-react";
import { ROUTES } from "../../../routes/routePaths";
import PortalSidebar from "../../../shared/components/layout/PortalSidebar";
import type { PortalSidebarItem } from "../../../shared/components/layout/PortalSidebar";

const NAV_ITEMS: PortalSidebarItem[] = [
  {
    label: "Dashboard",
    to: ROUTES.adminDashboard,
    icon: <LayoutDashboard size={18} />,
  },
];

const AdminLayout: React.FC = () => {
  return (
    <div className="portal-shell min-h-screen bg-gray-50 text-gray-900">
      <PortalSidebar
        title="Admin Portal"
        description="Manage users, verifications and platform activity"
        items={NAV_ITEMS}
      />
      <main className="min-h-screen bg-gray-50 pt-16 md:ml-60 md:pt-0">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 md:py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
