"use client";

import { MoreHorizontal } from "lucide-react";

// Figma activity dot colors by type
const TYPE_COLORS = {
  student:  "#3b82f6",  
  finance:  "#22c55e",
  staff:    "#eab308",  
  facility: "#a855f7", 
};

export default function RecentActivities({ activities }) {
  if (!activities) {
    return <div className="card h-[180px] rounded-xl bg-gray-50 animate-pulse" />;
  }

  return (
    <div className="card" style={{ padding: "18px 18px 16px" }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[14.5px] font-bold text-gray-900">Recent Activities</h3>
        <button className="text-gray-400 hover:text-gray-700 transition-colors">
          <MoreHorizontal size={18} strokeWidth={1.8} />
        </button>
      </div>

      <ol className="flex flex-col gap-0">
        {activities.map((activity, index) => {
          const isLast = index === activities.length - 1;
          const color  = TYPE_COLORS[activity.type] ?? "#3b82f6";

          return (
            <li key={index} className="flex gap-3">
              {/* Timeline track */}
              <div className="flex flex-col items-center mt-[3px] flex-shrink-0">
                <span
                  className="w-2.5 h-2.5 rounded-full border-2 border-white ring-2 flex-shrink-0"
                  style={{ background: color, boxShadow: `0 0 0 2px ${color}30` }}
                />
                {!isLast && (
                  <span className="w-px flex-1 mt-1 mb-1" style={{ background: "#e2e8f0", minHeight: 18 }} />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 pb-3">
                <p className="text-[13px] font-semibold text-gray-900 leading-snug">{activity.title}</p>
                <p className="text-[11.5px] text-gray-500 mt-0.5 flex items-center gap-1 flex-wrap">
                  <span className="truncate">{activity.subtitle}</span>
                  <span aria-hidden="true">·</span>
                  <span className="flex-shrink-0 text-gray-400">{activity.time}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
