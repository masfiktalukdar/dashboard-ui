import {
  TrendingUp, Landmark, GraduationCap, UserRound,
  Users, Award, Wallet,
} from "lucide-react";

const STAT_CARDS = [
  { key: "totalCampus",      label: "Total Campus",                gradient: "sc-campus",      Icon: Landmark      },
  { key: "totalStudent",     label: "Total Student",               gradient: "sc-student",     Icon: GraduationCap },
  { key: "totalTeacher",     label: "Total Teacher",               gradient: "sc-teacher",     Icon: UserRound     },
  { key: "totalStaff",       label: "Total Staff",                 gradient: "sc-staff",       Icon: Users         },
  { key: "totalScholarship", label: "Total Scholarship\nrecipient", gradient: "sc-scholarship", Icon: Award         },
  { key: "totalExpense",     label: "Total expense",               gradient: "sc-expense",     Icon: Wallet        },
  { key: "totalRevenue",     label: "Total Revenue",               gradient: "sc-revenue",     Icon: TrendingUp    },
];

export default function StatCards({ stats }) {
  if (!stats) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-7 gap-3">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="h-[108px] rounded-[14px] bg-gray-200 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7 gap-3">
      {STAT_CARDS.map(({ key, label, gradient, Icon }) => {
        const d = stats[key];
        if (!d) return null;

        return (
          <div
            key={key}
            className={`${gradient} relative overflow-hidden rounded-[13px] flex flex-col justify-between select-none`}
            style={{ padding: "14px 14px 12px", minHeight: 108 }}
          >
            {/* Decorative background circles */}
            <span className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-white/10 pointer-events-none" aria-hidden="true" />
            <span className="absolute -bottom-6 -right-2 w-12 h-12 rounded-full bg-white/07 pointer-events-none" aria-hidden="true" />

            {/* Label row */}
            <div className="flex items-start justify-between relative z-10">
              <p className="text-[11px] font-semibold text-white/90 leading-snug whitespace-pre-line max-w-[80%]">
                {label}
              </p>
              <div className="w-7 h-7 rounded-full bg-white/25 flex items-center justify-center flex-shrink-0">
                <Icon size={14} className="text-white" strokeWidth={2.2} />
              </div>
            </div>

            {/* Value + trend */}
            <div className="relative z-10 mt-1">
              <p className="text-[24px] sm:text-[26px] font-bold text-white leading-none tracking-tight">
                {d.value}
              </p>
              <p className="text-[10.5px] font-medium text-white/85 flex items-center gap-[3px] mt-1 leading-none">
                <TrendingUp size={11} strokeWidth={2.5} />
                {d.change}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
