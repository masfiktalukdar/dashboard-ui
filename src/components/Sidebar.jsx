"use client";

import { useState } from "react";
import {
  House, Building2, UserRound, GraduationCap, Users,
  Shield, MessageSquare, ClipboardCheck, BookOpen, MonitorPlay,
  Calendar, BarChart2, DollarSign, PlusCircle, Bell, X,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Overview",        icon: House   },
  { label: "Campus",          icon: Building2    },
  { label: "Teacher",         icon: UserRound    },
  { label: "Student",         icon: GraduationCap},
  { label: "Staff",           icon: Users        },
  { label: "Guardian",        icon: Shield       },
  { label: "Message",         icon: MessageSquare},
  { label: "Attendance",      icon: ClipboardCheck},
  { label: "Curriculum",      icon: BookOpen     },
  { label: "Online class",    icon: MonitorPlay  },
  { label: "Routine",         icon: Calendar     },
  { label: "Result",          icon: BarChart2    },
  { label: "Fees management", icon: DollarSign   },
  { label: "Add Campus",      icon: PlusCircle   },
  { label: "Notice board",    icon: Bell         },
];

export default function Sidebar({ collapsed, mobileOpen, onClose }) {
  const [active, setActive] = useState("Overview");

  const sidebarW = collapsed ? 64 : 240;

  const NavList = ({ isMobile = false }) => (
    <nav className="flex-1 overflow-y-auto overflow-x-hidden py-2.5" style={{ padding: "10px 6px" }} aria-label="Main navigation">
      {NAV_ITEMS.map(({ label, icon: Icon }) => {
        const isActive   = active === label;
        const isCollapsed = !isMobile && collapsed;

        return (
          <button
            key={label}
            onClick={() => { setActive(label); if (isMobile) onClose(); }}
            title={isCollapsed ? label : undefined}
            aria-current={isActive ? "page" : undefined}
            className={[
              "relative flex items-center w-full rounded-lg transition-all duration-150 group",
              isActive
                ? "bg-blue-50 text-blue-600"
                : "text-gray-500 hover:bg-gray-50 hover:text-gray-900",
              isCollapsed ? "justify-center px-0 py-2.5 mb-0.5" : "gap-2.5 px-3 py-2.5 mb-0.5",
            ].join(" ")}
          >
            <Icon
              size={isCollapsed ? 20 : 17}
              strokeWidth={isActive ? 2.2 : 1.7}
              className="shrink-0"
            />

            {!isCollapsed && (
              <span className="text-[13.5px] whitespace-nowrap truncate" style={{ fontWeight: isActive ? 600 : 500 }}>
                {label}
              </span>
            )}

            {/* Tooltip for collapsed state */}
            {isCollapsed && (
              <span className="pointer-events-none absolute left-full ml-2.5 px-2.5 py-1.5 rounded-lg shadow-lg text-[11.5px] font-medium text-white bg-gray-900 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-[70]">
                {label}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );

  return (
    <>
      <aside
        className="hidden md:flex flex-col fixed left-0 bottom-0 bg-white border-r border-gray-200 overflow-hidden transition-[width] duration-300 ease-in-out"
        style={{ top: 104, width: sidebarW, zIndex: 40 }}
        aria-label="Sidebar"
      >
        <NavList isMobile={false} />
      </aside>

      <aside
        className="md:hidden fixed inset-y-0 left-0 flex flex-col bg-white border-r border-gray-200 shadow-2xl transition-transform duration-300 ease-in-out"
        style={{ width: 260, transform: mobileOpen ? "translateX(0)" : "translateX(-100%)", zIndex: 60 }}
        aria-label="Mobile navigation"
      >
        {/* Mobile header */}
        <div className="flex items-center justify-between px-4 h-[52px] border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center gap-2">
            <Building2 size={20} className="text-blue-600" />
            <span className="text-[15px] font-bold text-gray-900">EduDashboard</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>
        <NavList isMobile={true} />
      </aside>
    </>
  );
}
