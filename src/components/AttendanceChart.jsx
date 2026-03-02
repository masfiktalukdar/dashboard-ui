"use client";

import { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { MoreHorizontal, ChevronDown } from "lucide-react";

const PERIOD_FILTERS   = ["Apr 2025", "May 2025", "Jun 2025"];
const AUDIENCE_FILTERS = ["Student", "Teacher", "Staff"];

const PRESENT_COLOR = "#4f78e4";   
const ABSENT_COLOR  = "#f97316";   

export default function AttendanceChart({ attendance }) {
  const [period,   setPeriod]   = useState("Apr 2025");
  const [audience, setAudience] = useState("Student");

  if (!attendance) {
    return <div className="card h-[230px] rounded-xl bg-gray-50 animate-pulse" />;
  }

  const { present = 80, absent = 20 } = attendance;

  const chartData = [
    { name: "Present", value: present, color: PRESENT_COLOR },
    { name: "Absent",  value: absent,  color: ABSENT_COLOR  },
  ];

  return (
    <div className="card" style={{ padding: "16px 18px 14px" }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-[14.5px] font-bold text-gray-900">Attendance</h3>
        <button className="text-gray-400 hover:text-gray-700 transition-colors">
          <MoreHorizontal size={18} strokeWidth={1.8} />
        </button>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mb-3">
        {chartData.map(d => (
          <div key={d.name} className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ background: d.color }} />
            <span className="text-[12px] text-gray-600 font-medium">{d.name}</span>
          </div>
        ))}
      </div>

      <div className="relative mx-auto" style={{ width: 148, height: 148 }}>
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
              cornerRadius={0}
              paddingAngle={0}
            >
              {chartData.map((d, i) => <Cell key={i} fill={d.color} />)}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center percentage */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-[26px] font-bold text-gray-900">{present}%</span>
        </div>
      </div>

      {/* Filter pills */}
      <div className="flex items-center justify-center gap-2.5 mt-3">
        <button
          className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-gray-200 bg-white text-[11.5px] text-gray-700 font-medium hover:bg-gray-50 transition-colors shadow-sm"
          onClick={() => {
            const i = PERIOD_FILTERS.indexOf(period);
            setPeriod(PERIOD_FILTERS[(i + 1) % PERIOD_FILTERS.length]);
          }}
        >
          {period} <ChevronDown size={11} className="text-gray-400" />
        </button>
        <button
          className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-gray-200 bg-white text-[11.5px] text-gray-700 font-medium hover:bg-gray-50 transition-colors shadow-sm"
          onClick={() => {
            const i = AUDIENCE_FILTERS.indexOf(audience);
            setAudience(AUDIENCE_FILTERS[(i + 1) % AUDIENCE_FILTERS.length]);
          }}
        >
          {audience} <ChevronDown size={11} className="text-gray-400" />
        </button>
      </div>
    </div>
  );
}
