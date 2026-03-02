"use client";

import { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { MoreHorizontal, ChevronDown } from "lucide-react";

const CHART_SEGMENTS = [
  { key: "paid",    label: "Paid",    color: "#22c55e" },
  { key: "pending", label: "Pending", color: "#f97316" },
  { key: "overDue", label: "Overdue", color: "#ef4444" },
];

function SliceTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-gray-900 text-white rounded-lg px-3 py-2 text-[12px] shadow-xl">
      <span className="font-semibold">{payload[0].name}: {payload[0].value}%</span>
    </div>
  );
}

export default function FeesManagement({ feesManagement }) {
  const [month, setMonth] = useState("November 2025");

  if (!feesManagement) {
    return <div className="card h-[270px] rounded-xl bg-gray-50 animate-pulse" />;
  }

  const { paid = 58, pending = 40, overDue = 2, total = 60 } = feesManagement;

  const chartData = [
    { name: "Paid",    value: paid,    color: "#22c55e" },
    { name: "Pending", value: pending, color: "#f97316" },
    { name: "Overdue", value: overDue, color: "#ef4444" },
  ];

  return (
    <div className="card" style={{ padding: "14px 18px 16px" }}>

      {/* Card header row */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-[14.5px] font-bold text-gray-900">Fees management</h3>
          {/* Month chip */}
          <button
            className="mt-1 flex items-center gap-1 text-[11.5px] text-gray-500 bg-gray-100 hover:bg-gray-200 px-2 py-0.5 rounded-md transition-colors"
            onClick={() => {}}
          >
            {month} <ChevronDown size={11} />
          </button>
        </div>

        {/* Right: overdue + pending labels + dots */}
        <div className="text-right flex flex-col items-end gap-0.5">
          <span className="text-[11.5px] font-semibold text-red-500">
            Over due {String(overDue).padStart(2, "0")}%
          </span>
          <span className="text-[11.5px] font-semibold text-orange-500">
            Pending {pending}%
          </span>
        </div>

        <button className="text-gray-400 hover:text-gray-700 ml-2 transition-colors self-start">
          <MoreHorizontal size={18} strokeWidth={1.8} />
        </button>
      </div>

      <div className="relative w-full" style={{ height: 152 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={46}
              outerRadius={68}
              startAngle={90}
              endAngle={-270}
              dataKey="value"
              stroke="none"
              cornerRadius={4}
              paddingAngle={3}
            >
              {chartData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
            </Pie>
            <Tooltip content={<SliceTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-[32px] font-bold leading-none" style={{ color: "#f97316" }}>
            {total}
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-5 mt-2">
        {CHART_SEGMENTS.map(({ label, color }) => (
          <div key={label} className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ background: color }} />
            <span className="text-[11.5px] text-gray-600 font-medium">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
