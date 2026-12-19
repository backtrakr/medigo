import { useQueryClient } from "@tanstack/react-query";
import { useAppMutation } from "../../../shared/hooks/useAppMutation";
import { useAppQuery } from "../../../shared/hooks/useAppQuery";
import { PATIENT_APPOINTMENT_HISTORY_KEY } from "../../patient/hooks/usePatientAppointments";
import { paymentService } from "../services/paymentService";
import type {
  InitiatePaymentRequest,
  PaymentPage,
  PaymentResponse,
  RazorpayInitiateResponse,
  VerifyRazorpayRequest,
} from "../types/payment.types";
import type { ResponseWrapper } from "../../../types/api.types";

export function useInitiateRazorpay() {
  return useAppMutation<
    ResponseWrapper<RazorpayInitiateResponse>,
    InitiatePaymentRequest
  >({
    mutationFn: (data) => paymentService.initiateRazorpay(data),
  });
}

export function useVerifyRazorpay() {
  const queryClient = useQueryClient();
  return useAppMutation<
    ResponseWrapper<PaymentResponse>,
    VerifyRazorpayRequest
  >({
    mutationFn: (data) => paymentService.verifyRazorpay(data),
    onSuccess: (_response, { appointmentId }) => {
      queryClient.invalidateQueries({
        queryKey: PATIENT_APPOINTMENT_HISTORY_KEY,
      });
      queryClient.invalidateQueries({
        queryKey: ["patient", "appointment", appointmentId],
      });
      queryClient.invalidateQueries({ queryKey: ["payment", "history"] });
    },
  });
}

export function usePaymentHistory(page = 0, size = 10) {
  return useAppQuery<ResponseWrapper<PaymentPage>>({
    queryKey: ["payment", "history", page, size],
    queryFn: () => paymentService.getPaymentHistory(page, size),
  });
}

export function usePaymentForAppointment(appointmentId: string) {
  return useAppQuery<ResponseWrapper<PaymentResponse>>({
    queryKey: ["payment", "appointment", appointmentId],
    queryFn: () => paymentService.getPaymentForAppointment(appointmentId),
    enabled: !!appointmentId,
  });
}
