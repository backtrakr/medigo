export type PaymentStatus =
  | "INITIATED"
  | "SUCCESS"
  | "FAILED"
  | "REFUNDED"
  | "REFUND_FAILED";

export interface InitiatePaymentRequest {
  appointmentId: string;
}

export interface RazorpayInitiateResponse extends PaymentResponse {
  gateway: "RAZORPAY";
  razorpayOrderId: string;
  razorpayKeyId: string;
}

export interface VerifyRazorpayRequest {
  appointmentId: string;
  razorpayPaymentId: string;
  razorpayOrderId: string;
  razorpaySignature: string;
}

export interface PaymentResponse {
  id: string;
  appointmentId: string;
  patientId: string;
  amount: number;
  currency: string;
  gateway: string;
  status: PaymentStatus;
  failureReason?: string | null;
  createdAt: string;
  razorpayOrderId: string | null;
  razorpayPaymentId: string | null;
  razorpayKeyId?: string;
}

export interface PaymentPage {
  content: PaymentResponse[];
  page: {
    number: number;
    size: number;
    totalElements: number;
    totalPages: number;
  };
}

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  INITIATED: "Initiated",
  SUCCESS: "Success",
  FAILED: "Failed",
  REFUNDED: "Refunded",
  REFUND_FAILED: "Refund Failed",
};

export const PAYMENT_STATUS_COLORS: Record<PaymentStatus, string> = {
  INITIATED: "bg-amber-100 text-amber-700",
  SUCCESS: "bg-green-100 text-green-700",
  FAILED: "bg-red-100 text-red-700",
  REFUNDED: "bg-blue-100 text-blue-700",
  REFUND_FAILED: "bg-red-100 text-red-500",
};
