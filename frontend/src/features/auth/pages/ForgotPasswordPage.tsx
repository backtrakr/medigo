import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Copy } from "lucide-react";
import { ROUTES } from "../../../routes/routePaths";
import { FieldErrorMessage } from "../../../shared/components/ui/FieldErrorMessage";
import Spinner from "../../../shared/components/ui/Spinner";
import FormCard from "../components/FormCard";
import { useForgotPassword } from "../hooks/useForgotPassword";
import { toast } from "sonner";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const {
    phoneNumber,
    setPhoneNumber,
    fieldErrors,
    formError,
    isPending,
    resetResponse,
    handleSubmit,
  } = useForgotPassword();
  const [copied, setCopied] = useState(false);

  const handleCopyToken = async () => {
    if (!resetResponse?.resetToken) return;
    await navigator.clipboard.writeText(resetResponse.resetToken);
    setCopied(true);
    toast.success("Reset token copied");
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleContinue = () => {
    if (!resetResponse) return;
    navigate(ROUTES.resetPassword, {
      state: {
        phoneNumber,
        resetToken: resetResponse.resetToken,
        expiresAt: resetResponse.expiresAt,
      },
    });
  };

  return (
    <div className="min-h-[100svh] bg-[#f8f9fa] text-[#202124]">
      <div className="relative min-h-[100svh] w-full bg-white">
        <div className="absolute top-4 left-4 z-20">
          <Link
            to={ROUTES.login}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50"
          >
            <ArrowLeft size={12} className="text-white" />
            Login
          </Link>
        </div>

        <div className="flex min-h-[100svh] items-center justify-center p-5 md:p-10">
          <div className="w-full max-w-xl">
            <FormCard
              title="Forgot Password"
              subtitle="Use your registered phone number to generate a one-time reset token."
              formError={formError}
              footer={
                <p className="text-center text-sm text-gray-600">
                  Remembered your password?{" "}
                  <Link
                    to={ROUTES.login}
                    className="font-semibold text-blue-700 transition-colors hover:text-blue-800"
                  >
                    Back to login
                  </Link>
                </p>
              }
            >
              <div className="rounded-2xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 mb-5">
                <div className="flex items-start gap-3">
                  <p className="text-sm text-amber-900">
                    Note: This application is in dev mode; and there is no SMS or Gmail delivery.
                  </p>
                </div>
              </div>

              {resetResponse ? (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4">
                    <div className="flex items-start gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-emerald-100">
                          Reset token generated
                        </p>
                        <p className="mt-1 text-xs text-emerald-800">
                          Copy this token and continue to the reset screen.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-[0.18em] text-gray-500 font-semibold">
                      Reset Token
                    </p>
                    <div className="flex items-center gap-2">
                      <input
                        readOnly
                        value={resetResponse.resetToken}
                        className="min-w-0 flex-1 rounded-lg border border-gray-200 bg-white px-3 py-3 font-mono text-sm text-gray-900 outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleCopyToken}
                        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-gray-700 transition-colors hover:bg-gray-50"
                      >
                        <Copy size={14} />
                        {copied ? "Copied" : "Copy"}
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-gray-950/50 p-4 text-sm text-gray-300">
                    <p className="font-semibold text-gray-100">Expires at</p>
                    <p className="mt-1 font-mono text-xs text-gray-400">
                      {new Date(resetResponse.expiresAt).toLocaleString("en-IN")}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleContinue}
                    className="w-full rounded-lg bg-blue-700 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
                  >
                    Continue to Reset Password
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="forgot-phone" className="block text-sm font-medium text-gray-700">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="forgot-phone"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="Enter registered phone number"
                      maxLength={10}
                      className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                    />
                    <FieldErrorMessage message={fieldErrors.phoneNumber} />
                  </div>

                  <button
                    type="submit"
                    disabled={isPending}
                    className="mt-2 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-blue-700 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isPending ? (
                      <>
                        <Spinner size="sm" />
                        <span>Generating token...</span>
                      </>
                    ) : (
                      "Generate Reset Token"
                    )}
                  </button>
                </form>
              )}
            </FormCard>
          </div>
        </div>
      </div>
    </div>
  );
}
