import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import {
  useAppointment,
  useCancelPatientAppointment,
} from "../hooks/usePatientAppointments";
import {
  useInitiateRazorpay,
  useVerifyRazorpay,
} from "../../payment/hooks/usePayment";
import { AppError } from "../../../shared/utils/errorParser";
import { toast } from "sonner";
import { ROUTES } from "../../../routes/routePaths";

// Imported components
import AppointmentStatusBanner from "../components/appointments/AppointmentStatusBanner";
import AppointmentDetailsCard from "../components/appointments/AppointmentDetailsCard";
import PaymentSection from "../components/appointments/PaymentSection";
import FeedbackSection from "../components/appointments/FeedbackSection";
import CancelAppointmentButton from "../components/appointments/CancelAppointmentButton";
import AppointmentNotFound from "../components/appointments/AppointmentNotFound";

// Razorpay types
declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  order_id: string;
  name: string;
  description: string;
  handler: (response: RazorpaySuccessResponse) => void;
  modal?: { ondismiss?: () => void };
  theme?: { color?: string };
}

interface RazorpayInstance {
  open(): void;
}

interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

const loadScript = (src: string): Promise<boolean> =>
  new Promise((resolve) => {
    if (src.includes("razorpay") && typeof window.Razorpay === "function")
      return resolve(true);

    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      existing.addEventListener("load", () => resolve(true));
      existing.addEventListener("error", () => resolve(false));
      return;
    }

    const s = document.createElement("script");
    s.src = src;
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });

type StatusKey =
  | "PENDING_PAYMENT"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED"
  | "NO_SHOW";

const AppointmentDetailPage: React.FC = () => {
  const { appointmentId } = useParams<{ appointmentId: string }>();
  const navigate = useNavigate();

  // Data fetching
  const { data: apptRes, isLoading, refetch } = useAppointment(appointmentId!);
  const appointment = apptRes?.data;

  // Payment mutations
  const { mutate: initiateRazorpay, isPending: isInitiatingRzp } =
    useInitiateRazorpay();
  const { mutate: verifyRazorpay, isPending: isVerifyingRzp } =
    useVerifyRazorpay();
  const { mutate: cancelAppointment, isPending: isCancelling } =
    useCancelPatientAppointment();

  // State management
  const [paymentProcessing, setPaymentProcessing] = React.useState(false);
  const [feedbackSubmitted, setFeedbackSubmitted] = React.useState(false);
  const [showFeedbackForm, setShowFeedbackForm] = React.useState(false);
  const [showCancelDialog, setShowCancelDialog] = React.useState(false);

  // Computed values
  const isInitiating = isInitiatingRzp;
  const isVerifying = isVerifyingRzp;
  const status = appointment?.status as StatusKey;
  const isPendingPayment = status === "PENDING_PAYMENT";
  const isConfirmed = status === "CONFIRMED";
  const isCompleted = status === "COMPLETED";

  // ── Razorpay Payment Flow ──
  const handleRazorpayPayment = async () => {
    if (!appointment) return;
    setPaymentProcessing(true);

    const loaded = await loadScript(
      "https://checkout.razorpay.com/v1/checkout.js",
    );
    if (!loaded) {
      toast.error("Failed to load Razorpay. Check your internet connection.");
      setPaymentProcessing(false);
      return;
    }

    initiateRazorpay(
      { appointmentId: appointment.id },
      {
        onSuccess: (res) => {
          const data = res.data;
          if (!data.razorpayKeyId?.trim()) {
            toast.error("Razorpay is not configured. Please contact support.");
            setPaymentProcessing(false);
            return;
          }

          const rzp = new window.Razorpay({
            key: data.razorpayKeyId,
            amount: data.amount,
            currency: data.currency,
            order_id: data.razorpayOrderId,
            name: "Medigo",
            description: "Doctor Consultation Fee",
            handler: (response) => {
              verifyRazorpay(
                {
                  appointmentId: appointment.id,
                  razorpayPaymentId: response.razorpay_payment_id,
                  razorpayOrderId: response.razorpay_order_id,
                  razorpaySignature: response.razorpay_signature,
                },
                {
                  onSuccess: () => {
                    toast.success("Payment successful! Appointment confirmed.");
                    refetch();
                    setPaymentProcessing(false);
                  },
                  onError: (err: AppError) => {
                    toast.error(`Verification failed: ${err.message}`);
                    setPaymentProcessing(false);
                  },
                },
              );
            },
            modal: {
              ondismiss: () => {
                toast("Payment cancelled.", { icon: "💸" });
                setPaymentProcessing(false);
              },
            },
            theme: { color: "#2563EB" },
          });
          rzp.open();
        },
        onError: (err: AppError) => {
          toast.error(err.message);
          setPaymentProcessing(false);
        },
      },
    );
  };

  const handlePaymentInitiate = () => {
    handleRazorpayPayment();
  };

  // ── Appointment Cancellation ──
  const handleCancelRequest = () => {
    setShowCancelDialog(true);
  };

  const handleCancelConfirm = () => {
    if (!appointment) return;

    cancelAppointment(
      { appointmentId: appointment.id, reason: "Cancelled by patient" },
      {
        onSuccess: () => {
          toast.success("Appointment cancelled.");
          setShowCancelDialog(false);
          refetch();
        },
        onError: (err: AppError) => {
          toast.error(err.message);
          setShowCancelDialog(false);
        },
      },
    );
  };

  // ── Render: Not Found State ──
  if (!isLoading && !appointment) {
    return <AppointmentNotFound isLoading={false} />;
  }

  // ── Render: Loading State ──
  if (isLoading) {
    return <AppointmentNotFound isLoading={true} />;
  }

  const appointmentData = appointment!;

  return (
    <div className="space-y-6 pb-8">
      {/* ── Header ── */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate(ROUTES.patientAppointments)}
          aria-label="Back to appointments"
          className="flex min-h-10 min-w-10 items-center justify-center rounded-lg text-gray-700 transition-colors hover:bg-gray-100"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Appointment Details
          </h1>
          <p className="mt-1 font-mono text-xs text-gray-700">
            {appointmentData.id}
          </p>
        </div>
      </div>

      {/* ── Status Banner ── */}
      <AppointmentStatusBanner
        status={status}
        cancellationReason={appointmentData.cancellationReason}
        appointmentDate={appointmentData.appointmentDate}
      />

      {/* ── Appointment Details ── */}
      <AppointmentDetailsCard
        appointmentDate={appointmentData.appointmentDate}
        startTime={appointmentData.startTime}
        endTime={appointmentData.endTime}
        consultationFees={appointmentData.consultationFees}
        paymentId={appointmentData.paymentId}
      />

      {/* ── Payment Section (Only for PENDING_PAYMENT) ── */}
      {isPendingPayment && (
        <PaymentSection
          consultationFees={appointmentData.consultationFees ?? 0}
          paymentProcessing={paymentProcessing}
          isInitiating={isInitiating}
          isVerifying={isVerifying}
          onPaymentInitiate={handlePaymentInitiate}
        />
      )}

      {/* ── Feedback Section (Only for COMPLETED) ── */}
      {isCompleted && (
        <FeedbackSection
          appointmentId={appointmentData.id}
          doctorId={appointmentData.doctorId}
          feedbackSubmitted={feedbackSubmitted}
          showFeedbackForm={showFeedbackForm}
          onShowFormChange={setShowFeedbackForm}
          onFeedbackSubmit={() => setFeedbackSubmitted(true)}
        />
      )}

      {/* Cancel appointment */}
      {(isPendingPayment || isConfirmed) && (
        <CancelAppointmentButton
          isCancelling={isCancelling}
          onCancel={handleCancelRequest}
        />
      )}

      {/* ── Back Link ── */}
      <div className="pt-3">
        <Link
          to={ROUTES.patientAppointments}
          className="inline-flex items-center gap-1.5 text-sm text-blue-700 transition-colors duration-200 hover:text-blue-800"
        >
          <ArrowLeft size={14} />
          Back to Appointments
        </Link>
      </div>

      {/* ── Cancel Confirmation Dialog ── */}
      {showCancelDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-appointment-title"
            aria-describedby="cancel-appointment-description"
            className="w-full max-w-md rounded-lg border border-gray-200 bg-white shadow-xl"
          >
            <div className="flex items-start gap-3 px-5 pb-3 pt-5 sm:px-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-700">
                <AlertTriangle size={18} aria-hidden="true" />
              </div>
              <div>
                <h3
                  id="cancel-appointment-title"
                  className="text-base font-semibold text-gray-900"
                >
                  Cancel Appointment?
                </h3>
                <p
                  id="cancel-appointment-description"
                  className="mt-1 text-sm text-gray-700"
                >
                  This action cannot be undone.
                </p>
              </div>
            </div>

            <div className="flex flex-col-reverse gap-2 border-t border-gray-100 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
              <button
                type="button"
                onClick={() => setShowCancelDialog(false)}
                disabled={isCancelling}
                className="min-h-11 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                No, Keep It
              </button>
              <button
                type="button"
                onClick={handleCancelConfirm}
                disabled={isCancelling}
                className="min-h-11 rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentDetailPage;
