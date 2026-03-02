"use client";

import { Bell, Calendar, Plus, Pencil, Trash2 } from "lucide-react";

const ICON_VARIANTS = [
  { Icon: Bell,     bg: "#fef3c7", color: "#d97706" },
  { Icon: Calendar, bg: "#f3e8ff", color: "#7c3aed" },
];

export default function NoticeBoard({ notices }) {
  if (!notices) {
    return <div className="card h-[200px] rounded-xl bg-gray-50 animate-pulse" />;
  }

  return (
    <div className="card" style={{ padding: "18px 18px 14px" }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[14.5px] font-bold text-gray-900">Notice Board</h3>
        <a href="#" className="text-[12px] font-semibold text-blue-600 hover:text-blue-700 transition-colors">
          Add Now
        </a>
      </div>

      <div className="flex flex-col gap-3">
        {notices.map((notice, index) => {
          const { Icon, bg, color } = ICON_VARIANTS[index % ICON_VARIANTS.length];

          return (
            <div key={index} className="flex gap-3 p-3 rounded-xl border border-gray-100 bg-gray-50/60">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: bg }}
              >
                <Icon size={17} style={{ color }} strokeWidth={2} />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-[12.5px] font-bold text-gray-900 leading-snug">{notice.title}</p>
                <p className="text-[11px] text-gray-500 mt-0.5 leading-relaxed line-clamp-2">
                  {notice.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Action row */}
      <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100">
        <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11.5px] font-semibold text-blue-600 bg-white border border-blue-200 hover:bg-blue-50 transition-colors shadow-sm">
          <Plus size={13} strokeWidth={2.5} />
          Add New
        </button>
        <button className="p-1.5 rounded-md text-gray-400 hover:text-blue-600 bg-white border border-gray-200 hover:border-blue-200 transition-colors shadow-sm" aria-label="Edit notice">
          <Pencil size={13} strokeWidth={2} />
        </button>
        <button className="p-1.5 rounded-md text-gray-400 hover:text-red-500 bg-white border border-gray-200 hover:border-red-200 transition-colors shadow-sm" aria-label="Delete notice">
          <Trash2 size={13} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
