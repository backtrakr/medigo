import React from "react";
import { Calendar, Clock, IndianRupee, Receipt, Sparkles } from "lucide-react";

interface AppointmentDetailsProps {
  appointmentDate: string;
  startTime: string;
  endTime: string;
  consultationFees?: number | null;
  paymentId?: string | null;
}

const formatTime = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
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

const DetailItem: React.FC<{
  icon: React.ReactNode;
  iconBg: string;
  label: string;
  value: string | number;
}> = ({ icon, iconBg, label, value }) => (
  <div className="flex items-center gap-3">
    <div
      className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg ${iconBg}`}
    >
      {icon}
    </div>
    <div>
      <p className="text-xs font-medium text-gray-700">{label}</p>
      <p className="mt-0.5 text-sm font-semibold text-gray-900">{value}</p>
    </div>
  </div>
);

const AppointmentDetailsCard: React.FC<AppointmentDetailsProps> = ({
  appointmentDate,
  startTime,
  endTime,
  consultationFees,
  paymentId,
}) => {
  return (
    <div className="rounded-lg border border-gray-200 bg-white px-5 py-5 sm:px-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-gray-700">
          Appointment Summary
        </p>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-800">
          <Sparkles size={11} aria-hidden="true" />
          Premium Booking
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <DetailItem
          icon={<Calendar size={16} className="text-blue-700" />}
          iconBg="border border-blue-100 bg-blue-50"
          label="Date"
          value={formatDate(appointmentDate)}
        />

        <DetailItem
          icon={<Clock size={16} className="text-blue-700" />}
          iconBg="border border-blue-100 bg-blue-50"
          label="Time"
          value={`${formatTime(startTime)} – ${formatTime(endTime)}`}
        />

        <DetailItem
          icon={<IndianRupee size={16} className="text-green-800" />}
          iconBg="border border-green-100 bg-green-50"
          label="Consultation Fee"
          value={`₹${consultationFees ?? "—"}`}
        />

        {paymentId && (
          <DetailItem
            icon={<Receipt size={16} className="text-green-800" />}
            iconBg="border border-green-100 bg-green-50"
            label="Payment ID"
            value={
              paymentId.length > 16 ? `${paymentId.slice(0, 16)}...` : paymentId
            }
          />
        )}
      </div>
    </div>
  );
};

export default AppointmentDetailsCard;
