import React from "react";
import {
  Bell,
  CalendarDays,
  CreditCard,
  LayoutDashboard,
  MapPin,
  Search,
  Star,
  User,
} from "lucide-react";
import { ROUTES } from "../../../routes/routePaths";
import { useUnreadNotificationCount } from "../../../features/notification/hooks/useNotifications";
import PortalSidebar from "../../../shared/components/layout/PortalSidebar";
import type { PortalSidebarItem } from "../../../shared/components/layout/PortalSidebar";

const NAV_ITEMS: PortalSidebarItem[] = [
  {
    label: "Dashboard",
    to: ROUTES.patientDashboard,
    icon: <LayoutDashboard size={18} />,
  },
  { label: "Find Doctors", to: ROUTES.findDoctors, icon: <Search size={18} /> },
  {
    label: "Appointments",
    to: ROUTES.patientAppointments,
    icon: <CalendarDays size={18} />,
  },
  {
    label: "Payments",
    to: ROUTES.patientPayments,
    icon: <CreditCard size={18} />,
  },
  { label: "Profile", to: ROUTES.patientProfile, icon: <User size={18} /> },
  { label: "Address", to: ROUTES.patientAddress, icon: <MapPin size={18} /> },
  {
    label: "Notifications",
    to: ROUTES.patientNotifications,
    icon: <Bell size={18} />,
  },
  {
    label: "My Feedback",
    to: ROUTES.patientFeedback,
    icon: <Star size={18} />,
  },
];

const PatientSidebar: React.FC = () => {
  const { data: unreadData } = useUnreadNotificationCount();
  const unreadCount = unreadData?.data?.unreadCount ?? 0;
  const items = NAV_ITEMS.map((item) =>
    item.label === "Notifications" ? { ...item, badge: unreadCount } : item,
  );

  return (
    <PortalSidebar
      title="Patient Portal"
      description="Appointments, care and your health details"
      items={items}
    />
  );
};

export default PatientSidebar;
