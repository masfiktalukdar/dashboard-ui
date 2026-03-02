"use client";

import { useState } from "react";
import { MoreHorizontal, ChevronDown } from "lucide-react";

const STATUS_CONFIG = [
  { key: "paid",    label: "Paid",    dot: "#22c55e", text: "#16a34a" },
  { key: "pending", label: "Pending", dot: "#f97316", text: "#ea580c" },
  { key: "overDue", label: "Overdue", dot: "#ef4444", text: "#dc2626" },
];

const PERIOD_OPTIONS = ["Annual", "Monthly", "Weekly"];

export default function FeeStatus({ feeStatus }) {
  const [period, setPeriod] = useState("Annual");

  if (!feeStatus) {
    return <div className="card h-[120px] rounded-xl bg-gray-50 animate-pulse" />;
  }

  return (
    <div className="card" style={{ padding: "16px 18px 14px" }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[14.5px] font-bold text-gray-900">Fee Status</h3>
        <div className="flex items-center gap-2">
          <button
            className="flex items-center gap-1 px-2.5 py-1 rounded-md border border-gray-200 text-[11.5px] text-gray-700 font-medium bg-white hover:bg-gray-50 transition-colors"
            onClick={() => {
              const i = PERIOD_OPTIONS.indexOf(period);
              setPeriod(PERIOD_OPTIONS[(i + 1) % PERIOD_OPTIONS.length]);
            }}
          >
            {period}
            <ChevronDown size={11} />
          </button>
          <button className="text-gray-400 hover:text-gray-700 transition-colors">
            <MoreHorizontal size={18} strokeWidth={1.8} />
          </button>
        </div>
      </div>

      {/* Three status boxes in a row */}
      <div className="grid grid-cols-3 gap-2">
        {STATUS_CONFIG.map(({ key, label, dot, text }) => {
          const value = feeStatus[key];
          return (
            <div
              key={key}
              className="flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl border border-gray-100 bg-gray-50/60"
            >
              <span className="text-[18px] font-bold text-gray-900 leading-none">{(value ?? 0).toLocaleString()}</span>
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: dot }} />
                <span className="text-[11px] font-semibold" style={{ color: text }}>{label}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
