import React from "react";
import { LockKeyhole } from "lucide-react";
import RazorpayPaymentOption from "./RazorpayPaymentOption";

interface PaymentSectionProps {
  consultationFees: number;
  paymentProcessing: boolean;
  isInitiating: boolean;
  isVerifying: boolean;
  onPaymentInitiate: () => void;
}

const PaymentSection: React.FC<PaymentSectionProps> = ({
  consultationFees,
  paymentProcessing,
  isInitiating,
  isVerifying,
  onPaymentInitiate,
}) => (
  <div className="rounded-lg border border-gray-200 bg-white px-5 py-5">
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-gray-700">
        Complete Payment
      </p>
      <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-2 py-1 text-[10px] font-semibold text-blue-800">
        <LockKeyhole size={11} />
        Secured Checkout
      </div>
    </div>

    <RazorpayPaymentOption
      onPay={onPaymentInitiate}
      isLoading={paymentProcessing || isInitiating || isVerifying}
      consultationFees={consultationFees}
    />
  </div>
);

export default PaymentSection;
