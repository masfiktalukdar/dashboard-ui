"use client";

import { useState } from "react";
import {
  Search, Bell, MoreVertical, Menu,
  PanelLeftClose, PanelLeftOpen, MessageSquareText, Building2,
} from "lucide-react";

export default function TopNavbar({ sidebarCollapsed, onToggleDesktop, onToggleMobile }) {
  const [globalSearch, setGlobalSearch]   = useState("");
  const [contentSearch, setContentSearch] = useState("");

  return (
    <div className="fixed inset-x-0 top-0 z-50 flex flex-col">

      <nav
        className="h-[52px] flex items-center justify-between"
        style={{ background: "#1a2540", padding: "0 24px" }}
        role="navigation"
        aria-label="Global navigation"
      >
        <div className="flex items-center gap-6">
          <button
            className="md:hidden text-white/70 hover:text-white"
            onClick={onToggleMobile}
            aria-label="Toggle navigation menu"
          >
            <Menu size={22} />
          </button>

          <div className="flex items-center gap-0.5 text-white select-none" aria-label="App logo">
            <span className="text-[28px] font-bold leading-none" style={{ fontFamily: "Georgia, serif" }}>π</span>
            <span className="text-[17px] font-bold tracking-tight ml-0.5">360</span>
          </div>

          <div className="hidden md:flex items-center gap-7">
            <a href="#" className="text-white text-[13px] font-semibold border-b-2 border-white pb-0.5 leading-5">
              Home
            </a>
            <a href="#" className="text-[#9fb2cc] hover:text-white text-[13px] font-medium leading-5 transition-colors">
              Institutions
            </a>
            <a href="#" className="text-[#9fb2cc] hover:text-white text-[13px] font-medium leading-5 transition-colors">
              Message
            </a>
          </div>
        </div>

        {/* Center: global search */}
        <div className="hidden sm:flex flex-1 max-w-[440px] mx-10">
          <label className="flex items-center gap-2 w-full h-9 px-4 rounded-full" style={{ background: "rgba(255,255,255,0.09)", border: "1px solid rgba(255,255,255,0.14)" }}>
            <Search size={15} className="text-[#8faac0] shrink-0" />
            <input
              type="search"
              value={globalSearch}
              onChange={e => setGlobalSearch(e.target.value)}
              placeholder="Search anything..."
              aria-label="Global search"
              className="bg-transparent outline-none text-[13px] text-white placeholder-[#7a97b5] w-full"
            />
          </label>
        </div>

          {/* Right: locale + overflow */}
          <div className="flex items-center gap-3">
            <button
              className="hidden sm:flex items-center gap-1.5 text-[#9fb2cc] hover:text-white transition-colors"
              aria-label="Change language"
            >
              <span className="text-[15px] leading-none">🇺🇸</span>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9" /></svg>
            </button>
            <button className="text-[#9fb2cc] hover:text-white transition-colors" aria-label="More options">
              <MoreVertical size={20} />
            </button>
          </div>
      </nav>

      <div
        className="h-[52px] flex items-center border-b border-gray-200"
        style={{ background: "#fff" }}
        role="banner"
      >
        <div
          className="hidden md:flex items-center justify-between flex-shrink-0 px-3 border-r border-gray-100"
          style={{ width: sidebarCollapsed ? 64 : 240, transition: "width 300ms ease" }}
        >
          {!sidebarCollapsed && (
            <div className="flex items-center gap-2 min-w-0">
              <Building2 size={20} className="text-blue-600 shrink-0" />
              <span className="text-[14.5px] font-bold text-gray-900 tracking-tight truncate">EduDashboard</span>
            </div>
          )}
          <button
            onClick={onToggleDesktop}
            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors ml-auto"
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {sidebarCollapsed
              ? <PanelLeftOpen  size={17} strokeWidth={1.8} />
              : <PanelLeftClose size={17} strokeWidth={1.8} />
            }
          </button>
        </div>

        {/* Search + actions */}
        <div className="flex flex-1 items-center justify-between px-4 gap-4 min-w-0">
          <label className="flex flex-1 items-center gap-2 h-9 px-3 max-w-[420px] rounded-md bg-gray-50 border border-gray-200 focus-within:border-blue-300 transition-colors">
            <Search size={14} className="text-gray-400 shrink-0" />
            <input
              type="search"
              value={contentSearch}
              onChange={e => setContentSearch(e.target.value)}
              placeholder="Search institutions, students, staff..."
              aria-label="Content search"
              className="bg-transparent outline-none text-[12.5px] text-gray-700 placeholder-gray-400 w-full"
            />
          </label>

          <div className="flex items-center gap-1 flex-shrink-0">
            <button className="hidden sm:flex p-2 text-gray-500 hover:text-blue-600 hover:bg-gray-100 rounded-md transition-colors" aria-label="Screen/display view">
              <MessageSquareText size={17} strokeWidth={1.8} />
            </button>
            <button className="relative p-2 text-gray-500 hover:text-blue-600 hover:bg-gray-100 rounded-md transition-colors" aria-label="Notifications">
              <Bell size={17} strokeWidth={1.8} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" aria-hidden="true" />
            </button>
            <button className="hidden sm:flex p-2 text-gray-500 hover:text-blue-600 hover:bg-gray-100 rounded-md transition-colors" aria-label="More actions">
              <MoreVertical size={17} strokeWidth={1.8} />
            </button>
            <button
              className="ml-1 w-8 h-8 rounded-full overflow-hidden ring-2 ring-offset-1 ring-blue-100 flex items-center justify-center bg-gray-800 cursor-pointer shrink-0"
              aria-label="User profile"
            >
              <img
                src="https://i.pravatar.cc/60?img=33"
                alt="Profile"
                className="w-full h-full object-cover"
                onError={e => { e.currentTarget.style.display = "none"; }}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
