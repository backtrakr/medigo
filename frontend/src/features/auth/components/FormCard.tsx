import type { ReactNode } from "react";
import { FormError } from "../../../shared/components/ui/FormError";

interface FormCardProps {
  title: string;
  subtitle: string;
  formError?: string | null;
  children: ReactNode;
  footer?: ReactNode;
  variant?: "default" | "plain";
}

export default function FormCard({
  title,
  subtitle,
  formError,
  children,
  footer,
  variant = "default",
}: FormCardProps) {
  return (
    <section
      className={`auth-form-card space-y-6 p-6 sm:p-8 ${
        variant === "plain" ? "border-0 shadow-none" : ""
      }`}
    >
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-gray-900">{title}</h2>
        <p className="mt-2 text-sm text-gray-600">{subtitle}</p>
      </div>

      <FormError error={formError} />

      {children}

      {footer && footer}
    </section>
  );
}
