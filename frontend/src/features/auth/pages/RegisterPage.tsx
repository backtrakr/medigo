import { Link } from "react-router-dom";
import { useState } from "react";
import { useRegister } from "../hooks/useRegister";
import { ROUTES } from "../../../routes/routePaths";
import { FieldErrorMessage } from "../../../shared/components/ui/FieldErrorMessage";
import Spinner from "../../../shared/components/ui/Spinner";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import FormCard from "../components/FormCard";
import PasswordStrengthIndicator from "../components/PasswordStrengthIndicator";

export default function RegisterPage() {
  const {
    activeTab,
    switchTab,
    form,
    handleChange,
    fieldErrors,
    formError,
    isPending,
    handleSubmit,
  } = useRegister();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="relative min-h-screen min-h-[100svh] bg-[#f8f9fa] text-[#202124]">
      <div className="relative z-10 min-h-screen min-h-[100svh] w-full">
        <div className="absolute top-4 left-4 z-20">
          <Link
            to={ROUTES.home}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50"
          >
            <ArrowLeft size={14} />
            Home
          </Link>
        </div>

        <div className="min-h-screen min-h-[100svh] w-full bg-white">
          <div className="grid min-h-screen min-h-[100svh] w-full lg:grid-cols-[1.1fr_1fr]">
            <section className="relative isolate hidden min-h-[100svh] flex-col justify-end overflow-hidden bg-slate-950 px-7 pb-8 pt-20 lg:flex lg:px-14 lg:pb-16">
              <img
                src="/images/auth-signup.jpg"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_35%]"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950 via-slate-950/55 to-slate-950/10" />
              <div className="max-w-xl">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-blue-200 sm:text-sm">
                  Welcome to Medigo
                </p>
                <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                  A healthier journey starts here.
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
                  Create your account to connect with trusted care and keep
                  everything you need for your health in one place.
                </p>
              </div>
            </section>

            {/* Right Form Section */}
            <div className="flex min-w-0 items-center justify-center px-6 pb-10 pt-20 sm:px-10 lg:px-12 lg:py-14">
              <div className="w-full max-w-md">
                {/* Tab Switcher */}
                <div
                  aria-label="Account type"
                  className="auth-role-tabs mb-6 flex gap-1 rounded-lg border border-gray-200 bg-gray-100 p-1"
                  role="tablist"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "patient"}
                    onClick={() => switchTab("patient")}
                    className="auth-role-tab min-h-11 flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors"
                  >
                    Patient
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "doctor"}
                    onClick={() => switchTab("doctor")}
                    className="auth-role-tab min-h-11 flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors"
                  >
                    Doctor
                  </button>
                </div>

                {/* Form Card */}
                <FormCard
                  title={`Create ${activeTab === "patient" ? "Patient" : "Doctor"} Account`}
                  subtitle={
                    activeTab === "patient"
                      ? "Access your health records and connect with healthcare providers"
                      : "Start providing care to patients on Medigo"
                  }
                  formError={formError}
                  variant="plain"
                  footer={
                    <p className="text-center text-sm text-gray-600">
                      Already have an account?{" "}
                      <Link
                        to={ROUTES.login}
                        className="font-semibold text-blue-700 transition-colors hover:text-blue-800"
                      >
                        Sign in
                      </Link>
                    </p>
                  }
                >
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name Row */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label htmlFor="register-first-name" className="block text-sm font-semibold text-gray-700">
                          First Name
                        </label>
                        <input
                          type="text"
                          id="register-first-name"
                          name="firstName"
                          value={form.firstName}
                          onChange={handleChange}
                          placeholder="First name"
                          className="w-full px-4 py-3 bg-gray-950/50 border border-gray-700/50 rounded-full text-sm text-white placeholder-gray-600 outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 focus:bg-gray-950 transition-all duration-200 hover:border-gray-600/50"
                        />
                        <FieldErrorMessage message={fieldErrors.firstName} />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="register-last-name" className="block text-sm font-semibold text-gray-700">
                          Last Name
                        </label>
                        <input
                          type="text"
                          id="register-last-name"
                          name="lastName"
                          value={form.lastName}
                          onChange={handleChange}
                          placeholder="Last name"
                          className="w-full px-4 py-3 bg-gray-950/50 border border-gray-700/50 rounded-full text-sm text-white placeholder-gray-600 outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 focus:bg-gray-950 transition-all duration-200 hover:border-gray-600/50"
                        />
                        <FieldErrorMessage message={fieldErrors.lastName} />
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <label htmlFor="register-phone" className="block text-sm font-semibold text-gray-700">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="register-phone"
                        name="phoneNumber"
                        value={form.phoneNumber}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        maxLength={10}
                        className="w-full px-4 py-3 bg-gray-950/50 border border-gray-700/50 rounded-full text-sm text-white placeholder-gray-600 outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 focus:bg-gray-950 transition-all duration-200 hover:border-gray-600/50"
                      />
                      <FieldErrorMessage message={fieldErrors.phoneNumber} />
                    </div>

                    {/* Password */}
                    <div className="space-y-2">
                      <label htmlFor="register-password" className="block text-sm font-semibold text-gray-700">
                        Password
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          id="register-password"
                          name="password"
                          value={form.password}
                          onChange={handleChange}
                          placeholder="Min. 8 characters"
                          className="w-full px-4 py-3 pr-12 bg-gray-950/50 border border-gray-700/50 rounded-full text-sm text-white placeholder-gray-600 outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 focus:bg-gray-950 transition-all duration-200 hover:border-gray-600/50"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors p-1"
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
                      <PasswordStrengthIndicator password={form.password} />
                      <FieldErrorMessage message={fieldErrors.password} />
                    </div>

                    {/* Confirm Password */}
                    <div className="space-y-2">
                      <label htmlFor="register-confirm-password" className="block text-sm font-semibold text-gray-700">
                        Confirm Password
                      </label>
                      <div className="relative">
                        <input
                          type={showConfirm ? "text" : "password"}
                          id="register-confirm-password"
                          name="confirmPassword"
                          value={form.confirmPassword}
                          onChange={handleChange}
                          placeholder="Re-enter your password"
                          className="w-full px-4 py-3 pr-12 bg-gray-950/50 border border-gray-700/50 rounded-full text-sm text-white placeholder-gray-600 outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 focus:bg-gray-950 transition-all duration-200 hover:border-gray-600/50"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirm((v) => !v)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors p-1"
                          aria-label={
                            showConfirm ? "Hide password" : "Show password"
                          }
                        >
                          {showConfirm ? (
                            <EyeOff size={18} />
                          ) : (
                            <Eye size={18} />
                          )}
                        </button>
                      </div>
                      <FieldErrorMessage
                        message={fieldErrors.confirmPassword}
                      />
                    </div>

                    {/* Doctor Info Alert */}
                    {activeTab === "doctor" && (
                      <div className="space-y-1.5 rounded-lg border border-amber-200 bg-amber-50 p-4">
                        <p className="text-sm font-semibold text-amber-900">
                          Important
                        </p>
                        <p className="text-sm leading-relaxed text-amber-900">
                          After registration, you'll need to complete the
                          onboarding process.
                        </p>
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isPending}
                      className="w-full mt-6 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white py-3 rounded-full text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] hover:shadow-blue-600/40"
                    >
                      {isPending ? (
                        <>
                          <Spinner size="sm" />
                          <span>Creating account...</span>
                        </>
                      ) : (
                        `Register as ${activeTab === "patient" ? "Patient" : "Doctor"}`
                      )}
                    </button>
                  </form>
                </FormCard>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
