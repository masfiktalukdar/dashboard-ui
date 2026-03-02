"use client";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from "recharts";
import { MoreHorizontal } from "lucide-react";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-lg p-3 min-w-[140px] text-xs">
      <p className="font-semibold text-gray-500 mb-2">{label}</p>
      {payload.map(e => (
        <div key={e.dataKey} className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ background: e.color }} />
            <span className="text-gray-500 capitalize">{e.dataKey}</span>
          </div>
          <span className="font-bold text-gray-900">₹{(e.value / 1000).toFixed(0)}K</span>
        </div>
      ))}
    </div>
  );
};

export default function EarningsChart({ earnings }) {
  if (!earnings) return (
    <div className="card p-5 h-[360px] animate-pulse bg-gray-50 rounded-xl" />
  );

  const data = earnings.months.map((m, i) => ({
    month: m,
    income: earnings.income[i],
    expense: earnings.expense[i],
  }));

  return (
    <div className="card flex flex-col" style={{ padding: "20px 20px 12px" }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-[15px] font-bold text-gray-900">Earnings</h3>
        <div className="flex items-center gap-5">
          <div className="legend-dot">
            <span style={{ background: "#4f78e4" }} />
            <span className="font-semibold text-gray-700">Income</span>
          </div>
          <div className="legend-dot">
            <span style={{ background: "#bfcfee" }} />
            <span className="font-semibold text-gray-700">Expense</span>
          </div>
          <button className="text-gray-400 hover:text-gray-700 transition-colors">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Chart area */}
      <div style={{ height: 260 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 8, bottom: 0, left: -20 }}>
            <defs>
              <linearGradient id="gradIncome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4f78e4" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#4f78e4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" stroke="#f1f5f9" vertical={false} />
            <XAxis
              dataKey="month"
              axisLine={false} tickLine={false}
              tick={{ fontSize: 11, fill: "#94a3b8", fontWeight: 500 }}
              dy={8}
            />
            <YAxis
              axisLine={false} tickLine={false}
              tick={{ fontSize: 11, fill: "#94a3b8", fontWeight: 500 }}
              tickFormatter={v => v >= 1000 ? `${v / 1000}K` : v}
              dx={-4}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#e2e8f0", strokeWidth: 1, strokeDasharray: "4 4" }} />
            <Area
              type="monotone" dataKey="expense"
              stroke="#bfcfee" strokeWidth={2.5}
              fill="none" dot={false}
              activeDot={{ r: 4, strokeWidth: 0, fill: "#bfcfee" }}
            />
            <Area
              type="monotone" dataKey="income"
              stroke="#4f78e4" strokeWidth={2.5}
              fill="url(#gradIncome)" dot={false}
              activeDot={{ r: 5, strokeWidth: 3, stroke: "#fff", fill: "#4f78e4" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom annotation */}
      <div className="flex items-center gap-5 mt-3 text-[10.5px] text-gray-400 font-medium">
        <span className="text-[#4f78e4]">● ₹137,000</span>
        <span>● ₹100,000</span>
        <span className="ml-auto">30th September, 2025</span>
      </div>
    </div>
  );
}
