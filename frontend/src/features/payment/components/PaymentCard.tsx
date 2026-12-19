import React from "react";
import { Link } from "react-router-dom";
import {
  IndianRupee,
  Calendar,
  CreditCard,
  CheckCircle2,
  XCircle,
  Clock,
  RotateCcw,
  ExternalLink,
} from "lucide-react";
import { appointmentDetailPath } from "../../../routes/routePaths";
import type { PaymentResponse, PaymentStatus } from "../types/payment.types";

// Status config
const STATUS_CONFIG: Record<
  PaymentStatus,
  {
    label: string;
    className: string;
    icon: React.ReactNode;
    iconClassName: string;
    amountClassName: string;
  }
> = {
  INITIATED: {
    label: "Initiated",
    className: "border border-amber-200 bg-amber-50 text-amber-800",
    icon: <Clock size={13} />,
    iconClassName: "bg-amber-50 text-amber-800",
    amountClassName: "text-gray-900",
  },
  SUCCESS: {
    label: "Completed",
    className: "border border-green-200 bg-green-50 text-green-800",
    icon: <CheckCircle2 size={13} />,
    iconClassName: "bg-green-50 text-green-800",
    amountClassName: "text-green-800",
  },
  FAILED: {
    label: "Failed",
    className: "border border-red-200 bg-red-50 text-red-800",
    icon: <XCircle size={13} />,
    iconClassName: "bg-red-50 text-red-800",
    amountClassName: "text-red-800 line-through",
  },
  REFUNDED: {
    label: "Refunded",
    className: "border border-blue-200 bg-blue-50 text-blue-800",
    icon: <RotateCcw size={13} />,
    iconClassName: "bg-blue-50 text-blue-800",
    amountClassName: "text-gray-900",
  },
  REFUND_FAILED: {
    label: "Refund Failed",
    className: "border border-red-200 bg-red-50 text-red-800",
    icon: <XCircle size={13} />,
    iconClassName: "bg-red-50 text-red-800",
    amountClassName: "text-gray-900",
  },
};

interface PaymentCardProps {
  payment: PaymentResponse;
}

export const PaymentCard: React.FC<PaymentCardProps> = ({ payment }) => {
  const cfg = STATUS_CONFIG[payment.status] ?? STATUS_CONFIG.INITIATED;

  const amountRupees = payment.amount;
  const txnId =
    payment.razorpayPaymentId ??
    payment.id;

  const formattedDate = new Date(payment.createdAt).toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    },
  );
  const formattedTime = new Date(payment.createdAt).toLocaleTimeString(
    "en-IN",
    {
      hour: "2-digit",
      minute: "2-digit",
    },
  );

  return (
    <article className="rounded-lg border border-gray-200 bg-white p-4 transition-colors hover:border-gray-300 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        {/* Left: icon + info */}
        <div className="flex min-w-0 items-start gap-3">
          <div
            className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg ${cfg.iconClassName}`}
            aria-hidden="true"
          >
            <CreditCard size={18} />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-semibold text-gray-900">
                {payment.gateway === "RAZORPAY" ? "Razorpay" : "Legacy payment"}
              </p>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${cfg.className}`}
              >
                <span aria-hidden="true">{cfg.icon}</span>
                {cfg.label}
              </span>
            </div>
            <div className="mt-1.5">
              <p className="text-xs text-gray-700">Transaction ID</p>
              <p
                title={txnId}
                className="max-w-[240px] truncate font-mono text-xs text-gray-700"
              >
                {txnId}
              </p>
            </div>
          </div>
        </div>

        {/* Right: amount */}
        <div className="flex-shrink-0 sm:text-right">
          <p
            className={`flex items-center gap-0.5 text-lg font-semibold tabular-nums ${cfg.amountClassName}`}
          >
            <IndianRupee size={16} aria-hidden="true" />
            {amountRupees.toLocaleString("en-IN")}
          </p>
          <p className="mt-0.5 text-xs text-gray-700">{payment.currency}</p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex flex-col gap-3 border-t border-gray-100 pt-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-700">
          <span className="flex items-center gap-1.5">
            <Calendar size={14} aria-hidden="true" />
            {formattedDate}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={14} aria-hidden="true" />
            {formattedTime}
          </span>
        </div>
        <Link
          to={appointmentDetailPath(payment.appointmentId)}
          className="inline-flex min-h-11 items-center gap-1.5 self-start rounded-lg px-3 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:self-auto"
        >
          View Appointment
          <ExternalLink size={14} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
};
