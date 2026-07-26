/**
 * CS CAMPUS — Quests Page
 */
"use client";

import { useState } from "react";
import Link from "next/link";
import { Swords, CheckCircle2, Circle, Flame, Gift, ChevronRight } from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import ProgressBar from "@/components/ui/progress-bar";
import { mockQuests } from "@/lib/mock-data";

export default function QuestsPage() {
  const [tab, setTab] = useState<"daily" | "weekly">("daily");
  const completed = mockQuests.filter((q) => q.isCompleted).length;

  return (
    <div className="fade-in max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold text-white flex items-center gap-3 tracking-tight min-h-[100px]">
          <Swords className="w-7 h-7 text-purple-400" /> Quests
        </h1>
        <p className="text-sm text-slate-500 mt-1 min-h-[30px]">Complete quests to earn XP and maintain your streak</p>
      </div>
      <div className="grid grid-cols-3 gap-4 min-h-[60px]">
        {[
          { label: "Completed", value: `${completed}/${mockQuests.length}`, icon: CheckCircle2, color: "text-emerald-400" },
          { label: "XP Available", value: "295", icon: Gift, color: "text-blue-400" },
          { label: "Streak Bonus", value: "2x", icon: Flame, color: "text-orange-400" },
        ].map((s, i) => (
          <GlassCard key={i} hover={false} padding="sm" className="flex items-center gap-3 p-4 ">
            <s.icon className={`w-5 h-5 ${s.color}`} />
            <div>
              <p className="text-lg font-bold text-white">{s.value}</p>
              <p className="text-[11px] text-slate-500">{s.label}</p>
            </div>
          </GlassCard>
        ))}
      </div>
      <div className="flex items-center gap-3 min-h-[60px]">
        {(["daily", "weekly"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-5 py-2 rounded-xl text-sm font-medium capitalize transition-all ${tab === t ? "bg-blue-500/15 text-blue-400 border border-blue-500/30" : "bg-white/[0.03] text-slate-500 border border-white/[0.06]"}`}
          >{t} Quests</button>
        ))}
      </div>
      <div className="space-y-6 flex flex-col gap-4">
        {mockQuests.map((quest) => (
          <Link key={quest.id} href={`/quests/${quest.id}`} style={{ textDecoration: "none" }}>
            <div
              className={`rounded-2xl bg-white/[0.03] border p-5 transition-all hover:bg-white/[0.05] cursor-pointer group ${quest.isCompleted ? "border-emerald-500/20 bg-emerald-500/[0.02]" : "border-white/[0.06] hover:border-white/[0.12]"}`}
            >
              <div className="flex items-center gap-6">
                {quest.isCompleted ? <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" /> : <Circle className="w-6 h-6 text-slate-600 flex-shrink-0" />}
                <div className="flex-1 ">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className={`text-sm font-semibold ${quest.isCompleted ? "text-slate-500 line-through" : "text-white"}`}>{quest.icon} {quest.title}</h3>
                    <span className="text-xs font-bold text-blue-400">+{quest.xpReward} XP</span>
                  </div>
                  <p className="text-xs text-slate-500 mb-2">{quest.description}</p>
                  <ProgressBar value={quest.progress} max={quest.maxProgress} color={quest.isCompleted ? "green" : "blue"} size="sm" />
                  <span className="text-[11px] text-slate-500 mt-1 inline-block">{quest.progress}/{quest.maxProgress}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition-colors flex-shrink-0" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
