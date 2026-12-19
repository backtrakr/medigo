import React from "react";

interface InfoRowProps {
  label: string;
  value: string | null | undefined;
}

const InfoRow: React.FC<InfoRowProps> = ({ label, value }) => (
  <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-2 last:border-0">
    <span className="text-xs text-gray-600">{label}</span>
    <span className="text-right text-sm font-medium text-gray-900">{value || "—"}</span>
  </div>
);

export default InfoRow;
