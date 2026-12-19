import React from "react";
import { BadgeCheck, CreditCard, LockKeyhole, Shield } from "lucide-react";

interface RazorpayPaymentOptionProps {
  onPay: () => void;
  isLoading: boolean;
  consultationFees: number;
}

const RazorpayPaymentOption: React.FC<RazorpayPaymentOptionProps> = ({
  onPay,
  isLoading,
  consultationFees,
}) => (
  <div className="space-y-4">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-700">
        Payment gateway
      </p>
      <div className="inline-flex items-center gap-1.5 rounded-full border border-green-200 bg-green-50 px-2 py-1 text-[10px] font-semibold text-green-800">
        <BadgeCheck size={11} />
        PCI DSS Compliant
      </div>
    </div>

    <div className="flex min-h-24 flex-col items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-[#e8f0fe] py-4 text-sm font-semibold">
      <CreditCard className="text-blue-800" size={20} />
      <span className="text-base text-blue-900">Razorpay</span>
      <span className="text-xs font-medium text-blue-800">Selected</span>
    </div>

    <div className="rounded-lg border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-xs text-gray-700">
      Pay securely using UPI, Net Banking, cards, and wallets.
    </div>

    <button
      type="button"
      onClick={onPay}
      disabled={isLoading}
      className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-blue-700 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <CreditCard size={15} />
      {isLoading ? "Preparing secure checkout..." : `Pay ₹${consultationFees}`}
    </button>

    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-gray-700">
      <span className="inline-flex items-center gap-1.5">
        <Shield size={12} />
        Encrypted transaction
      </span>
      <span className="inline-flex items-center gap-1.5">
        <LockKeyhole size={12} />
        Secure checkout
      </span>
    </div>
  </div>
);

export default RazorpayPaymentOption;
