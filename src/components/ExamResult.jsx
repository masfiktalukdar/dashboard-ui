"use client";

import { useState } from "react";
import {
  ChevronDown, Search, Eye, Pencil, Trash2, ExternalLink,
} from "lucide-react";

const FILTER_OPTIONS = {
  campus:     ["All Campus", "Uttara", "Diabari", "Bashundhara"],
  department: ["All Departments", "Science", "Arts", "Commerce"],
  class:      ["All Classes", "Class 6", "Class 7", "Class 8", "Class 9"],
  section:    ["All Sections", "A", "B", "C", "D"],
  subject:    ["All Subjects", "Math", "English", "Science", "History"],
  date:       ["All Dates", "Oct 2025", "Nov 2025", "Dec 2025"],
};

const TABLE_COLS = ["Roll No", "Name", "Campus", "Department", "Class", "Subject", "Exam type", "Date", "Marks", "Result", "Action", "Get result"];

function FilterDropdown({ label, options }) {
  const [value, setValue] = useState(options[0]);
  return (
    <div className="relative">
      <select
        value={value}
        onChange={e => setValue(e.target.value)}
        className="appearance-none bg-white border border-gray-200 text-[12.5px] font-medium text-gray-700 pl-3 pr-8 py-2 rounded-lg cursor-pointer outline-none hover:border-blue-300 transition-colors"
      >
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
    </div>
  );
}

export default function ExamResult({ examResults }) {
  const [search, setSearch] = useState("");

  if (!examResults) {
    return <div className="card h-[300px] rounded-xl bg-gray-50 animate-pulse" />;
  }

  const filtered = search
    ? examResults.filter(r =>
        r.name?.toLowerCase().includes(search.toLowerCase()) ||
        String(r.rollNo).includes(search)
      )
    : examResults;

  return (
    <div className="card overflow-hidden">
      {/* Filter bar */}
      <div className="flex flex-wrap items-center gap-2 px-5 py-4 border-b border-gray-100">
        {Object.entries(FILTER_OPTIONS).map(([key, opts]) => (
          <FilterDropdown key={key} label={key} options={opts} />
        ))}
      </div>

      {/* Title + search row */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
        <h3 className="text-[14.5px] font-bold text-gray-900">Exam result</h3>
        <label className="flex items-center gap-2 h-8 px-3 rounded-md bg-gray-50 border border-gray-200 focus-within:border-blue-300 transition-colors max-w-[220px] w-full">
          <Search size={13} className="text-gray-400 shrink-0" />
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by Name or Roll No..."
            className="bg-transparent outline-none text-[12px] text-gray-700 placeholder-gray-400 w-full"
          />
        </label>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left min-w-[860px]">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              {TABLE_COLS.map(col => (
                <th key={col} className="px-4 py-3 text-[11.5px] font-semibold text-gray-500 whitespace-nowrap">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((row, i) => (
              <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/40 transition-colors">
                <td className="px-4 py-3 text-[12.5px] font-bold text-gray-700">{row.rollNo}</td>
                <td className="px-4 py-3 text-[12.5px] font-semibold text-gray-900 whitespace-nowrap">{row.name}</td>
                <td className="px-4 py-3 text-[12.5px] text-gray-600 whitespace-nowrap">{row.campus}</td>
                <td className="px-4 py-3 text-[12.5px] text-gray-600">{row.department}</td>
                <td className="px-4 py-3 text-[12.5px] text-gray-600">{row.class}</td>
                <td className="px-4 py-3 text-[12.5px] text-gray-600">{row.subject}</td>
                <td className="px-4 py-3 text-[12.5px] text-gray-600 whitespace-nowrap">{row.examType}</td>
                <td className="px-4 py-3 text-[12.5px] text-gray-600 whitespace-nowrap">{row.date}</td>
                <td className="px-4 py-3 text-[12.5px] text-gray-600">{row.marks}</td>
                {/* Result pill */}
                <td className="px-4 py-3">
                  <span className="inline-block px-2.5 py-0.5 rounded-md text-[11.5px] font-bold bg-blue-50 text-blue-600">
                    {row.result}
                  </span>
                </td>
                {/* Action icons */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button className="text-blue-400 hover:text-blue-600 transition-colors" aria-label="View details">
                      <Eye size={15} strokeWidth={1.8} />
                    </button>
                    <button className="text-green-400 hover:text-green-600 transition-colors" aria-label="Edit result">
                      <Pencil size={14} strokeWidth={1.8} />
                    </button>
                    <button className="text-red-400 hover:text-red-600 transition-colors" aria-label="Delete result">
                      <Trash2 size={14} strokeWidth={1.8} />
                    </button>
                  </div>
                </td>
                {/* Get result */}
                <td className="px-4 py-3">
                  <button className="text-green-500 hover:text-green-700 transition-colors" aria-label="Get result">
                    <ExternalLink size={14} strokeWidth={1.8} />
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
