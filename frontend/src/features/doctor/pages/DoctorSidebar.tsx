import React from "react";
import {
  Bell,
  Building2,
  CalendarDays,
  LayoutDashboard,
  Star,
  User,
} from "lucide-react";
import { ROUTES } from "../../../routes/routePaths";
import { useUnreadNotificationCount } from "../../notification/hooks/useNotifications";
import PortalSidebar from "../../../shared/components/layout/PortalSidebar";
import type { PortalSidebarItem } from "../../../shared/components/layout/PortalSidebar";

const NAV_ITEMS: PortalSidebarItem[] = [
  {
    label: "Dashboard",
    to: ROUTES.doctorDashboard,
    icon: <LayoutDashboard size={18} />,
  },
  { label: "Profile", to: ROUTES.doctorProfile, icon: <User size={18} /> },
  { label: "Clinics", to: ROUTES.doctorClinics, icon: <Building2 size={18} /> },
  {
    label: "Appointments",
    to: ROUTES.doctorAppointments,
    icon: <CalendarDays size={18} />,
  },
  {
    label: "Notifications",
    to: ROUTES.doctorNotifications,
    icon: <Bell size={18} />,
  },
  { label: "My Reviews", to: ROUTES.doctorFeedback, icon: <Star size={18} /> },
];

const DoctorSidebar: React.FC = () => {
  const { data: unreadData } = useUnreadNotificationCount();
  const unreadCount = unreadData?.data?.unreadCount ?? 0;
  const items = NAV_ITEMS.map((item) =>
    item.label === "Notifications" ? { ...item, badge: unreadCount } : item,
  );

  return (
    <PortalSidebar
      title="Doctor Portal"
      description="Manage your practice and patient care"
      items={items}
    />
  );
};

export default DoctorSidebar;
