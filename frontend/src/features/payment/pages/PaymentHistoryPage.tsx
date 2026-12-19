import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePaymentHistory } from "../hooks/usePayment";
import Spinner from "../../../shared/components/ui/Spinner";
import { PaymentCard } from "../components/PaymentCard";
import { PaymentStats } from "../components/PaymentStats";
import { PaymentEmpty } from "../components/PaymentEmpty";

const PaymentHistoryPage: React.FC = () => {
  const [page, setPage] = useState(0);
  const PAGE_SIZE = 8;

  const { data, isLoading, isError, refetch } = usePaymentHistory(
    page,
    PAGE_SIZE,
  );
  const payments = data?.data?.content ?? [];
  const pageInfo = data?.data?.page;
  const totalPages = pageInfo?.totalPages ?? 0;
  const totalElements = pageInfo?.totalElements ?? 0;

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">
          Payment history
        </h1>
        <p className="mt-1 text-sm text-gray-700">
          All payment transactions for your appointments
        </p>
      </div>

      {/* Summary stats (only when data is loaded) */}
      {!isLoading && payments.length > 0 && (
        <PaymentStats payments={payments} totalElements={totalElements} />
      )}

      {/* Content */}
      {isLoading ? (
        <div
          role="status"
          className="flex items-center justify-center gap-3 rounded-lg border border-gray-200 bg-white py-14 text-sm text-gray-700"
        >
          <Spinner size="lg" />
          Loading payment history...
        </div>
      ) : isError && !data ? (
        <div
          role="alert"
          className="flex flex-col items-center gap-3 rounded-lg border border-red-200 bg-white px-5 py-12 text-center"
        >
          <p className="text-sm text-red-800">
            Could not load your payment history.
          </p>
          <button
            type="button"
            onClick={() => {
              void refetch();
            }}
            className="min-h-11 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Try again
          </button>
        </div>
      ) : payments.length === 0 ? (
        <PaymentEmpty />
      ) : (
        <div className="space-y-3">
          {payments.map((p) => (
            <PaymentCard key={p.id} payment={p} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col gap-3 border-t border-gray-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-700">
            Page <span className="font-medium text-gray-900">{page + 1}</span>{" "}
            of <span className="font-medium text-gray-900">{totalPages}</span>
            <span className="ml-2 text-gray-700">
              ({totalElements} transactions)
            </span>
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="flex min-h-11 items-center gap-1 rounded-lg border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <ChevronLeft size={16} aria-hidden="true" /> Prev
            </button>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page >= totalPages - 1}
              className="flex min-h-11 items-center gap-1 rounded-lg border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Next <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentHistoryPage;
