import { useLocation, Link } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { ROUTES } from "../../../routes/routePaths";
import { FieldErrorMessage } from "../../../shared/components/ui/FieldErrorMessage";
import Spinner from "../../../shared/components/ui/Spinner";
import FormCard from "../components/FormCard";
import { useResetPassword } from "../hooks/useResetPassword";
import type { Location } from "react-router-dom";
import { useState } from "react";

type ResetLocationState = {
  phoneNumber?: string;
  resetToken?: string;
  expiresAt?: string;
} | null;

export default function ResetPasswordPage() {
  const location = useLocation() as Location & { state: ResetLocationState };
  const initialToken = location.state?.resetToken ?? "";
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const {
    resetToken,
    setResetToken,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    fieldErrors,
    formError,
    isPending,
    handleSubmit,
  } = useResetPassword(initialToken);

  return (
    <div className="min-h-[100svh] bg-[#f8f9fa] text-[#202124]">
      <div className="relative min-h-[100svh] w-full bg-white">
        <div className="absolute top-4 left-4 z-20">
          <Link
            to={ROUTES.forgotPassword}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50"
          >
            <ArrowLeft size={14} />
            Back
          </Link>
        </div>

        <div className="flex min-h-[100svh] items-center justify-center p-5 md:p-10">
          <div className="w-full max-w-xl">
            <FormCard
              title="Reset Password"
              subtitle="Enter the one-time reset token and choose a new password."
              formError={formError}
              footer={
                <p className="text-center text-sm text-gray-600">
                  Need a fresh token?{" "}
                  <Link
                    to={ROUTES.forgotPassword}
                    className="font-semibold text-blue-700 transition-colors hover:text-blue-800"
                  >
                    Request again
                  </Link>
                </p>
              }
            >
              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 mb-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck size={18} className="mt-0.5 text-emerald-300" />
                  <p className="text-sm text-emerald-900">
                    Because there is no email or SMS delivery, the token is shown
                    in-app for demo use. Paste it here to complete the reset.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="reset-token" className="block text-sm font-medium text-gray-700">
                    Reset Token
                  </label>
                  <input
                    type="text"
                    id="reset-token"
                    value={resetToken}
                    onChange={(e) => setResetToken(e.target.value)}
                    placeholder="Paste the reset token"
                    className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 font-mono text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                  />
                  <FieldErrorMessage message={fieldErrors.resetToken} />
                </div>

                <div className="space-y-2">
                  <label htmlFor="new-password" className="block text-sm font-medium text-gray-700">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="new-password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new password"
                      className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 pr-12 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gray-500 transition-colors hover:text-gray-900"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  <FieldErrorMessage message={fieldErrors.newPassword} />
                </div>

                <div className="space-y-2">
                  <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      id="confirm-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm new password"
                      className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 pr-12 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((value) => !value)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gray-500 transition-colors hover:text-gray-900"
                      aria-label={
                        showConfirmPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                  <FieldErrorMessage message={fieldErrors.confirmPassword} />
                </div>

                <button
                  type="submit"
                  disabled={isPending}
                  className="mt-2 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-blue-700 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isPending ? (
                    <>
                      <Spinner size="sm" />
                      <span>Updating password...</span>
                    </>
                  ) : (
                    "Reset Password"
                  )}
                </button>
              </form>
            </FormCard>
          </div>
        </div>
      </div>
    </div>
  );
}
