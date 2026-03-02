"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { MoreHorizontal, PersonStanding } from "lucide-react";

const BOYS_COLOR  = "#9b99e3";   
const GIRLS_COLOR = "#f0d94e";  
const BOYS_TRACK  = "#e8e8f8";   
const GIRLS_TRACK = "#f9f2c2";   

function buildSlices(pct, total) {
  return [{ v: pct }, { v: total - pct }];
}

function Donut({ pct, total, fill, track, label, count }) {
  const data = buildSlices(pct, total);

  return (
    <div className="flex flex-col items-center gap-2.5">
      {/* Ring + center icon */}
      <div className="relative" style={{ width: 110, height: 110 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={38}
              outerRadius={52}
              startAngle={90}
              endAngle={-270}
              dataKey="v"
              stroke="none"
              cornerRadius={6}
              paddingAngle={2}
            >
              <Cell fill={fill} />
              <Cell fill={track} />
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none gap-0.5">
          <PersonStanding size={18} style={{ color: fill }} strokeWidth={2.2} />
          <span className="text-[14px] font-bold leading-none" style={{ color: fill }}>
            {pct}%
          </span>
        </div>
      </div>

      {/* Count label */}
      <div className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: fill }} />
        <span className="text-[12.5px] font-bold text-gray-900">{count.toLocaleString()}</span>
        <span className="text-[12px] text-gray-500">({label})</span>
      </div>
    </div>
  );
}

export default function StudentsChart({ students }) {
  if (!students) {
    return <div className="card h-[210px] rounded-xl bg-gray-50 animate-pulse" />;
  }

  const {
    boys      = 53,
    girls     = 47,
    boysCount  = 3178,
    girlsCount = 2731,
  } = students;

  const total = boys + girls;

  return (
    <div className="card" style={{ padding: "18px 18px 16px" }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[14.5px] font-bold text-gray-900">Students</h3>
        <button className="text-gray-400 hover:text-gray-700 transition-colors">
          <MoreHorizontal size={18} strokeWidth={1.8} />
        </button>
      </div>

      <div className="flex items-center justify-around">
        <Donut
          pct={boys}   total={total}
          fill={BOYS_COLOR}   track={BOYS_TRACK}
          label="boys"  count={boysCount}
        />
        <Donut
          pct={girls}  total={total}
          fill={GIRLS_COLOR}  track={GIRLS_TRACK}
          label="Girls" count={girlsCount}
        />
      </div>
    </div>
  );
}
