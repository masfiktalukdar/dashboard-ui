"use client";

import { Plus, Trash2, MoreHorizontal } from "lucide-react";

const TYPE_PILL_STYLES = {
  "Bangla medium":  { bg: "#dbeafe", color: "#1d4ed8" },
  "English medium": { bg: "#f3e8ff", color: "#6d28d9" },
};

function TypePill({ type }) {
  const style = TYPE_PILL_STYLES[type] ?? { bg: "#f1f5f9", color: "#475569" };
  return (
    <span
      className="inline-block px-2 py-0.5 rounded-md text-[10.5px] font-semibold leading-5 whitespace-nowrap"
      style={{ background: style.bg, color: style.color }}
    >
      {type}
    </span>
  );
}

function StatusBadge({ status }) {
  const isActive = status?.toLowerCase() === "active";
  return (
    <span
      className="inline-block px-2 py-0.5 rounded-full text-[10.5px] font-semibold"
      style={{
        background: isActive ? "#dcfce7" : "#fee2e2",
        color:      isActive ? "#15803d" : "#b91c1c",
      }}
    >
      {status}
    </span>
  );
}

export default function InstitutionOverview({ institutions }) {
  if (!institutions) {
    return <div className="card h-[260px] rounded-xl bg-gray-50 animate-pulse" />;
  }

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <h3 className="text-[14.5px] font-bold text-gray-900">Institution Overview</h3>
        <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold text-white transition-opacity hover:opacity-90 shadow-sm" style={{ background: "#22c55e" }}>
          <Plus size={13} strokeWidth={2.5} />
          Add Campus
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left min-w-[560px]">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              {["Campus", "Type", "Students", "Staff", "Revenue", "Status", ""].map(h => (
                <th key={h} className="px-5 py-3 text-[11.5px] font-semibold text-gray-500 whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {institutions.map((row, i) => (
              <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/40 transition-colors">
                <td className="px-5 py-3 text-[13px] font-semibold text-gray-900 whitespace-nowrap">{row.name}</td>
                <td className="px-5 py-3"><TypePill type={row.type} /></td>
                <td className="px-5 py-3 text-[13px] text-gray-700">{row.students}</td>
                <td className="px-5 py-3 text-[13px] text-gray-700">{row.staff}</td>
                <td className="px-5 py-3 text-[13px] text-gray-700 whitespace-nowrap">৳{row.revenue}</td>
                <td className="px-5 py-3"><StatusBadge status={row.status} /></td>
                <td className="px-5 py-3">
                  <button className="text-gray-400 hover:text-red-500 transition-colors" aria-label="Delete campus">
                    <Trash2 size={15} strokeWidth={1.8} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
