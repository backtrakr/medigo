import React from "react";
import { AlertCircle, CheckCircle2, XCircle } from "lucide-react";

type StatusKey =
  | "PENDING_PAYMENT"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED"
  | "NO_SHOW";

interface StatusConfig {
  bg: string;
  text: string;
  sub: string;
  icon: React.ReactNode;
  label: string;
  subtitle: string;
}

interface AppointmentStatusBannerProps {
  status: StatusKey;
  cancellationReason?: string | null;
  appointmentDate?: string;
}

const STATUS_CONFIG: Record<StatusKey, StatusConfig> = {
  PENDING_PAYMENT: {
    bg: "bg-amber-50 border-amber-200",
    text: "text-amber-900",
    sub: "text-amber-800",
    icon: <AlertCircle size={20} className="flex-shrink-0 text-amber-800" />,
    label: "Pending Payment",
    subtitle: "Complete payment to confirm your appointment slot.",
  },
  CONFIRMED: {
    bg: "bg-blue-50 border-blue-200",
    text: "text-blue-900",
    sub: "text-blue-800",
    icon: <CheckCircle2 size={20} className="flex-shrink-0 text-blue-800" />,
    label: "Confirmed",
    subtitle: "Your appointment is confirmed.",
  },
  COMPLETED: {
    bg: "bg-green-50 border-green-200",
    text: "text-green-900",
    sub: "text-green-800",
    icon: <CheckCircle2 size={20} className="flex-shrink-0 text-green-800" />,
    label: "Completed",
    subtitle: "This appointment has been completed.",
  },
  CANCELLED: {
    bg: "bg-red-50 border-red-200",
    text: "text-red-900",
    sub: "text-red-800",
    icon: <XCircle size={20} className="flex-shrink-0 text-red-800" />,
    label: "Cancelled",
    subtitle: "This appointment was cancelled.",
  },
  NO_SHOW: {
    bg: "bg-gray-100 border-gray-200",
    text: "text-gray-900",
    sub: "text-gray-700",
    icon: <XCircle size={20} className="flex-shrink-0 text-gray-700" />,
    label: "No Show",
    subtitle: "Patient did not attend the appointment.",
  },
};

const formatDate = (d: string) => {
  if (!d) return "Date is not provided";
  const date = new Date(d);
  if (isNaN(date.getTime())) {
    console.log("Invalid date string received!", d);
    return "Invalid date format";
  }
  return new Date(d).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const AppointmentStatusBanner: React.FC<AppointmentStatusBannerProps> = ({
  status,
  cancellationReason,
  appointmentDate,
}) => {
  const statusCfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.CANCELLED;

  return (
    <div
      className={`flex items-start gap-4 rounded-lg border px-5 py-5 ${statusCfg.bg}`}
    >
      {statusCfg.icon}
      <div className="flex-1">
        <p className={`text-sm font-bold ${statusCfg.text}`}>
          {statusCfg.label}
        </p>
        <p className={`mt-1 text-xs leading-relaxed ${statusCfg.sub}`}>
          {status === "CONFIRMED" && appointmentDate
            ? `Confirmed for ${formatDate(appointmentDate)}.`
            : status === "CANCELLED" && cancellationReason
              ? `Reason: ${cancellationReason}`
              : statusCfg.subtitle}
        </p>
      </div>
    </div>
  );
};

export default AppointmentStatusBanner;