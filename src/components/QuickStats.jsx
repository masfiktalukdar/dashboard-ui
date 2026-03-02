"use client";

import { MoreHorizontal } from "lucide-react";

const STAT_ROWS = [
  { key: "enrollmentRate",    label: "Enrollment Rate"    },
  { key: "staffRetention",    label: "Staff Retention"    },
  { key: "budgetUtilization", label: "Budget Utilization" },
  { key: "facilityUsage",     label: "Facility Usage"     },
];

export default function QuickStats({ quickStats }) {
  if (!quickStats) {
    return <div className="card h-[140px] rounded-xl bg-gray-50 animate-pulse" />;
  }

  return (
    <div className="card" style={{ padding: "18px 18px 14px" }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[14.5px] font-bold text-gray-900">Quick Stats</h3>
        <button className="text-gray-400 hover:text-gray-700 transition-colors">
          <MoreHorizontal size={18} strokeWidth={1.8} />
        </button>
      </div>

      <div className="flex flex-col divide-y divide-gray-50">
        {STAT_ROWS.map(({ key, label }) => (
          <div key={key} className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0">
            <span className="text-[13px] text-gray-600">{label}</span>
            <span className="text-[13px] font-semibold text-gray-900">{quickStats[key]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
