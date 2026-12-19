import React from "react";
import { Link } from "react-router-dom";
import { Receipt } from "lucide-react";
import { ROUTES } from "../../../routes/routePaths";

export const PaymentEmpty: React.FC = () => (
  <div className="flex flex-col items-center gap-3 rounded-lg border border-gray-200 bg-white px-5 py-16 text-center">
    <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-gray-100 text-gray-700">
      <Receipt size={24} aria-hidden="true" />
    </div>
    <p className="text-base font-medium text-gray-900">
      No payment records yet
    </p>
    <p className="max-w-sm text-sm leading-6 text-gray-700">
      Payments for your appointments will appear here once you complete a
      booking.
    </p>
    <Link
      to={ROUTES.findDoctors}
      className="mt-1 inline-flex min-h-11 items-center justify-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
    >
      Find a Doctor
    </Link>
  </div>
);
