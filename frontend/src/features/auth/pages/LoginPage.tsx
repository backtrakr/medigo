import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { useLogin } from "../hooks/useLogin";
import { ROUTES } from "../../../routes/routePaths";
import { FieldErrorMessage } from "../../../shared/components/ui/FieldErrorMessage";
import Spinner from "../../../shared/components/ui/Spinner";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import FormCard from "../components/FormCard";

export default function LoginPage() {
  const location = useLocation() as {
    state?: { passwordResetSuccess?: boolean };
  };
  const {
    phoneNumber,
    setPhoneNumber,
    password,
    setPassword,
    fieldErrors,
    formError,
    isPending,
    handleSubmit,
  } = useLogin();

  const [showPassword, setShowPassword] = useState(false);
  const passwordResetSuccess = Boolean(location.state?.passwordResetSuccess);

  return (
    <div className="min-h-[100svh] bg-[#f8f9fa] text-[#202124]">

      <div className="relative min-h-[100svh] w-full">
        <div className="absolute top-4 left-4 z-20">
          <Link
            to={ROUTES.home}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50"
          >
            <ArrowLeft size={14} />
            Home
          </Link>
        </div>

        <div className="min-h-[100svh] w-full overflow-hidden bg-white">
          <div className="grid min-h-[100svh] w-full lg:grid-cols-[1.1fr_1fr]">
            {/* Left Visual Section */}
            <div className="hidden lg:flex relative overflow-hidden p-10 bg-gradient-to-br from-emerald-900 via-cyan-800 to-black">
              <div className="absolute inset-0 opacity-35 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.45),transparent_55%),radial-gradient(circle_at_85%_70%,rgba(34,211,238,0.35),transparent_45%)]"></div>
              <div className="absolute top-10 left-10 h-40 w-40 rounded-full bg-emerald-400/20 blur-3xl"></div>
              <div className="absolute bottom-12 right-12 h-52 w-52 rounded-full bg-cyan-400/20 blur-3xl"></div>
              <div className="absolute top-1/3 right-16 h-24 w-24 rounded-2xl border border-white/20 bg-white/10 rotate-12"></div>

              <div className="relative z-10 w-full p-8 flex flex-col justify-between">
                <div>
                  <h2 className="mt-6 text-4xl font-bold leading-tight text-white">
                    Continue your healthcare journey
                  </h2>
                  <p className="mt-4 text-base text-emerald-100/80 max-w-md">
                    Access appointments, medical records, and secure updates in
                    one place with your Medigo account.
                  </p>

                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
                      <p className="text-xs uppercase tracking-wide text-emerald-200">
                        Access
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        Instant dashboard login
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
                      <p className="text-xs uppercase tracking-wide text-cyan-200">
                        Security
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        Protected role-based access
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl border border-white/15 bg-gradient-to-r from-white/10 to-white/5 p-4">
                    <p className="text-sm font-semibold text-white">
                      What you can do after login
                    </p>
                    <div className="mt-3 space-y-2 text-sm text-emerald-100/90">
                      <p>• Manage appointments and payments quickly</p>
                      <p>• Track notifications and clinical updates</p>
                      <p>• Continue care with verified providers</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      <img
                        src="/avatars/2.png"
                        alt="user"
                        className="h-8 w-8 rounded-full border-2 border-indigo-900 object-cover"
                      />
                      <img
                        src="/avatars/1.png"
                        alt="user"
                        className="h-8 w-8 rounded-full border-2 border-indigo-900 object-cover"
                      />
                      <img
                        src="/avatars/3.png"
                        alt="user"
                        className="h-8 w-8 rounded-full border-2 border-indigo-900 object-cover"
                      />
                    </div>
                    <p className="text-xs text-emerald-100/80">
                      Trusted by patients and doctors every day
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form Section */}
            <div className="min-h-[100svh] overflow-y-auto">
              <div className="flex min-h-[100svh] items-center justify-center p-5 md:p-10 lg:p-12">
                <div className="w-full max-w-lg">
                  <FormCard
                    title="Welcome Back"
                    subtitle="Sign in to continue to your Medigo account"
                    formError={formError}
                    footer={
                      <p className="text-center text-sm text-gray-600">
                        Don&apos;t have an account?{" "}
                        <Link
                          to={ROUTES.register}
                          className="font-semibold text-blue-700 transition-colors hover:text-blue-800"
                        >
                          Create one
                        </Link>
                      </p>
                    }
                    >
                      {passwordResetSuccess && (
                        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3">
                          <p className="text-sm text-emerald-100">
                            Your password has been reset successfully. You can
                            sign in with the new password now.
                          </p>
                        </div>
                      )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                      {/* Phone Number Input */}
                      <div className="space-y-2">
                        <label htmlFor="login-phone" className="block text-sm font-medium text-gray-700">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="login-phone"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          placeholder="Enter 10-digit number"
                          maxLength={10}
                          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                        />
                        <FieldErrorMessage message={fieldErrors.phoneNumber} />
                      </div>

                      {/* Password Input */}
                      <div className="space-y-2">
                        <label htmlFor="login-password" className="block text-sm font-medium text-gray-700">
                          Password
                        </label>
                        <div className="relative">
                          <input
                            type={showPassword ? "text" : "password"}
                            id="login-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 pr-12 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((v) => !v)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gray-500 transition-colors hover:text-gray-900"
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                          >
                            {showPassword ? (
                              <EyeOff size={18} />
                            ) : (
                              <Eye size={18} />
                            )}
                          </button>
                        </div>
                        <FieldErrorMessage message={fieldErrors.password} />
                        <div className="pt-1 text-right">
                          <Link
                            to={ROUTES.forgotPassword}
                            className="text-xs text-blue-700 transition-colors hover:text-blue-800"
                          >
                            Forgot password?
                          </Link>
                        </div>
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={isPending}
                        className="mt-6 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-blue-700 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isPending ? (
                          <>
                            <Spinner size="sm" />
                            <span>Signing in...</span>
                          </>
                        ) : (
                          "Login"
                        )}
                      </button>
                    </form>
                  </FormCard>

                  <p className="mt-6 text-center text-xs text-gray-600">
                    By signing in, you agree to our{" "}
                    <a
                      href="#"
                      className="text-blue-700 transition-colors hover:text-blue-800"
                    >
                      Terms of Service
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
