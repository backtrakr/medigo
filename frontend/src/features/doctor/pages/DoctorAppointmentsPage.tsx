import React, { useState } from "react";
import TodayTab from "../components/appointments/TodayTab";
import HistoryTab from "../components/appointments/HistoryTab";

type MainTab = "today" | "history";

const DoctorAppointmentsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<MainTab>("today");

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Appointments</h1>
        <p className="mt-1 text-sm text-gray-700">
          Manage your patient appointments
        </p>
      </div>

      {/* Main tabs */}
      <div
        role="group"
        aria-label="Appointment views"
        className="inline-flex max-w-full gap-1 rounded-lg border border-gray-200 bg-white p-1"
      >
        {[
          { key: "today" as MainTab, label: "Today's" },
          { key: "history" as MainTab, label: "History" },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            aria-pressed={activeTab === t.key}
            onClick={() => setActiveTab(t.key)}
            className={`min-h-10 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === t.key
                ? "bg-blue-700 text-white"
                : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === "today" ? <TodayTab /> : <HistoryTab />}
    </div>
  );
};

export default DoctorAppointmentsPage;
