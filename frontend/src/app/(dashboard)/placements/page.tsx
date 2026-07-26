/**
 * CS CAMPUS — Placements Page
 */
"use client";

import { GraduationCap, TrendingUp, Users, Award } from "lucide-react";
import GlassCard from "@/components/ui/glass-card";

export default function PlacementsPage() {
  return (
    <div className="fade-in max-w-4xl mx-auto space-y-6 flex flex-col gap-6">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold text-white flex items-center gap-3 tracking-tight min-h-[100px]">
          <GraduationCap className="w-7 h-7 text-emerald-400" /> Placements
        </h1>
        <p className="text-sm text-slate-500 mt-1">Track placement stats and prepare for campus drives</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Companies", value: "50+", icon: Users, color: "text-blue-400" },
          { label: "Avg Package", value: "₹12 LPA", icon: TrendingUp, color: "text-emerald-400" },
          { label: "Highest", value: "₹45 LPA", icon: Award, color: "text-amber-400" },
          { label: "Placed", value: "87%", icon: GraduationCap, color: "text-purple-400" },
        ].map((s, i) => (
          <GlassCard key={i} hover={false} padding="sm" className="p-4 text-center">
            <s.icon className={`w-6 h-6 ${s.color} mx-auto mb-2`} />
            <p className="text-xl font-bold text-white">{s.value}</p>
            <p className="text-[11px] text-slate-500">{s.label}</p>
          </GlassCard>
        ))}
      </div>
      <GlassCard hover={false} className="p-6">
        <h3 className="text-sm font-semibold text-white mt-4 mb-4 min-h-[40px]">Upcoming Campus Drives</h3>
        <div className="space-y-3">
          {[
            { company: "Google", date: "Dec 15, 2025", role: "SDE Intern", package: "₹30 LPA" },
            { company: "Microsoft", date: "Dec 20, 2025", role: "SDE-1", package: "₹25 LPA" },
            { company: "Amazon", date: "Jan 5, 2026", role: "SDE Intern", package: "₹28 LPA" },
          ].map((drive, i) => (
            <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.04] transition-all">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-lg">🏢</div>
                <div>
                  <p className="text-sm font-medium text-white">{drive.company}</p>
                  <p className="text-[11px] text-slate-500">{drive.role}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-emerald-400">{drive.package}</p>
                <p className="text-[11px] text-slate-500">{drive.date}</p>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
