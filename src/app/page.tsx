"use client";

import { useState, useEffect, useCallback } from "react";
import { Loader2 } from "lucide-react";
import TopNavbar           from "@/components/TopNavbar";
import Sidebar             from "@/components/Sidebar";
import StatCards           from "@/components/StatCards";
import EarningsChart       from "@/components/EarningsChart";
import AttendanceChart     from "@/components/AttendanceChart";
import FeeStatus           from "@/components/FeeStatus";
import StudentsChart       from "@/components/StudentsChart";
import RecentActivities    from "@/components/RecentActivities";
import InstitutionOverview from "@/components/InstitutionOverview";
import FeesManagement      from "@/components/FeesManagement";
import QuickStats          from "@/components/QuickStats";
import NoticeBoard         from "@/components/NoticeBoard";
import ExamResult          from "@/components/ExamResult";

export default function DashboardPage() {
  const [data, setData]                       = useState(null);
  const [loading, setLoading]                  = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen]            = useState(false);

  // Close mobile nav on desktop viewport
  useEffect(() => {
    const handler = () => { if (window.innerWidth >= 768) setMobileOpen(false); };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  // Load dashboard data
  useEffect(() => {
    fetch("/api/dashboard")
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const handleToggleDesktop = useCallback(() => setSidebarCollapsed(v => !v), []);
  const handleToggleMobile  = useCallback(() => setMobileOpen(v => !v), []);
  const handleCloseMobile   = useCallback(() => setMobileOpen(false), []);

  const SIDEBAR_W = sidebarCollapsed ? 64 : 240;

  return (
    <div className="min-h-screen" style={{ background: "#f0f2f5" }}>

      {/* Two-layer fixed header — z-50 */}
      <TopNavbar
        sidebarCollapsed={sidebarCollapsed}
        onToggleDesktop={handleToggleDesktop}
        onToggleMobile={handleToggleMobile}
      />

      {/* Mobile overlay backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[45] bg-black/40 md:hidden"
          style={{ backdropFilter: "blur(2px)" }}
          onClick={handleCloseMobile}
        />
      )}

      {/* Sidebar nav */}
      <Sidebar
        collapsed={sidebarCollapsed}
        mobileOpen={mobileOpen}
        onClose={handleCloseMobile}
      />

      <main
        className="pt-[104px] transition-[margin-left] duration-300 ease-in-out"
        style={{ marginLeft: SIDEBAR_W }}
      >
        <style>{`@media(max-width:767px){main{margin-left:0!important}}`}</style>

        <div className="px-4 sm:px-6 lg:px-7 py-5 pb-20">
          {loading ? (
            <div className="flex items-center justify-center h-[60vh] gap-2 text-gray-400">
              <Loader2 size={26} className="animate-spin text-blue-500" />
              <span className="text-sm font-medium">Loading dashboard…</span>
            </div>
          ) : (
            <DashboardContent data={data} />
          )}
        </div>
      </main>
    </div>
  );
}

function DashboardContent({ data }: { data: any }) {
  return (
    <>
      {/* Page heading row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h1 className="text-[21px] font-bold text-gray-900 leading-tight">Dashboard Overview</h1>
          <p className="text-[12.5px] text-gray-500 mt-0.5 hidden sm:block">
            Welcome to your educational institution&lsquo;s management dashboard
          </p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            className="inline-flex items-center gap-1.5 px-4 py-[7px] rounded-lg text-[13px] font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
            style={{ background: "#1a2540" }}
          >
            Institution Details
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-3 py-[7px] rounded-lg shadow-sm">
            <span className="text-[11px] text-gray-400 font-medium">Academic Year</span>
            <select className="bg-transparent text-[13px] font-semibold text-gray-800 outline-none cursor-pointer">
              <option>2229</option>
              <option>2025</option>
              <option>2026</option>
            </select>
          </div>
        </div>
      </div>

      {/* 7 Stat cards */}
      <StatCards stats={data?.stats} />

      {/* 3-column dashboard grid */}
      <div className="dashboard-grid mt-5">
        {/* Col 1 — wide: chart + table */}
        <div className="flex flex-col gap-5 min-w-0">
          <EarningsChart earnings={data?.earnings} />
          <InstitutionOverview institutions={data?.institutions} />
        </div>

        {/* Col 2 — mid: attendance + students + fees donut + quick stats */}
        <div className="flex flex-col gap-5 min-w-0">
          <AttendanceChart attendance={data?.attendance} />
          <StudentsChart   students={data?.students} />
          <FeesManagement  feesManagement={data?.feesManagement} />
          <QuickStats      quickStats={data?.quickStats} />
        </div>

        {/* Col 3 — right: fee status + activities + notices */}
        <div className="flex flex-col gap-5 min-w-0">
          <FeeStatus        feeStatus={data?.feeStatus} />
          <RecentActivities activities={data?.recentActivities} />
          <NoticeBoard      notices={data?.notices} />
        </div>
      </div>

      {/* Exam results — full width */}
      <div className="mt-5">
        <ExamResult examResults={data?.examResults} />
      </div>

      {/* Footer */}
      <footer className="mt-10 pt-5 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center text-[11.5px] text-gray-400 gap-2 select-none">
        <span>© 2025 MY SOFTAKE PLC. All rights reserved.</span>
        <div className="flex gap-5">
          <a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
        </div>
      </footer>
    </>
  );
}
