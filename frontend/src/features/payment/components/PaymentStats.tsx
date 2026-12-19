import React from "react";
import { Receipt, CheckCircle2, IndianRupee } from "lucide-react";
import type { PaymentResponse } from "../types/payment.types";

interface StatProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  iconClassName: string;
}

const Stat: React.FC<StatProps> = ({
  label,
  value,
  icon,
  iconClassName,
}) => (
  <div className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 bg-white p-4">
    <div>
      <p className="text-sm text-gray-700">{label}</p>
      <p className="mt-1 text-xl font-semibold tabular-nums text-gray-900">
        {value}
      </p>
    </div>
    <span
      className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg ${iconClassName}`}
      aria-hidden="true"
    >
      {icon}
    </span>
  </div>
);

interface PaymentStatsProps {
  payments: PaymentResponse[];
  totalElements: number;
}

export const PaymentStats: React.FC<PaymentStatsProps> = ({
  payments,
  totalElements,
}) => {
  const completed = payments.filter((p) => p.status === "SUCCESS");
  const totalSpentRupees = completed.reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <Stat
        label="Total transactions"
        value={String(totalElements)}
        icon={<Receipt size={18} />}
        iconClassName="bg-gray-100 text-gray-700"
      />
      <Stat
        label="Successful (this page)"
        value={String(completed.length)}
        icon={<CheckCircle2 size={18} />}
        iconClassName="bg-green-50 text-green-800"
      />
      <Stat
        label="Spent (this page)"
        value={`₹${totalSpentRupees.toLocaleString("en-IN")}`}
        icon={<IndianRupee size={18} />}
        iconClassName="bg-blue-50 text-blue-700"
      />
    </div>
  );
};
