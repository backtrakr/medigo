import { apiClient } from "../../../lib/axios";
import type { ResponseWrapper } from "../../../types/api.types";
import type {
  InitiatePaymentRequest,
  PaymentPage,
  PaymentResponse,
  RazorpayInitiateResponse,
  VerifyRazorpayRequest,
} from "../types/payment.types";

export const paymentService = {
  initiateRazorpay: async (
    data: InitiatePaymentRequest,
  ): Promise<ResponseWrapper<RazorpayInitiateResponse>> => {
    const res = await apiClient.post<ResponseWrapper<RazorpayInitiateResponse>>(
      "/payment/initiate",
      { ...data, gatewayType: "RAZORPAY" },
    );
    return res.data;
  },

  verifyRazorpay: async (
    data: VerifyRazorpayRequest,
  ): Promise<ResponseWrapper<PaymentResponse>> => {
    const res = await apiClient.post<ResponseWrapper<PaymentResponse>>(
      "/payment/verify",
      data,
    );
    return res.data;
  },

  getPaymentHistory: async (
    page = 0,
    size = 10,
  ): Promise<ResponseWrapper<PaymentPage>> => {
    const res = await apiClient.get<ResponseWrapper<PaymentPage>>(
      "/payment/history",
      { params: { page, size } },
    );
    return res.data;
  },

  getPaymentForAppointment: async (
    appointmentId: string,
  ): Promise<ResponseWrapper<PaymentResponse>> => {
    const res = await apiClient.get<ResponseWrapper<PaymentResponse>>(
      `/payment/appointment/${appointmentId}`,
    );
    return res.data;
  },
};
