/**
 * CS CAMPUS — Leaderboard Page
 * Fetches from backend API, falls back to mock data
 */
"use client";

import { useState, useEffect } from "react";
import { Trophy, Medal, Flame, TrendingUp } from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import { mockLeaderboard } from "@/lib/mock-data";
import { apiGetLeaderboard } from "@/lib/api";
import { useAuthStore } from "@/store/useAuthStore";

const tabs = [
  { id: "all_time", label: "All Time", icon: Trophy },
  { id: "weekly", label: "Weekly", icon: TrendingUp },
  { id: "friends", label: "Friends", icon: Medal },
];

const rankStyles: Record<number, { badge: string; ring: string }> = {
  1: { badge: "bg-gradient-to-br from-amber-400 to-amber-600 text-black shadow-[0_0_20px_rgba(245,158,11,0.4)]", ring: "ring-amber-400/30" },
  2: { badge: "bg-gradient-to-br from-slate-300 to-slate-500 text-black shadow-[0_0_15px_rgba(148,163,184,0.3)]", ring: "ring-slate-400/30" },
  3: { badge: "bg-gradient-to-br from-orange-400 to-orange-600 text-black shadow-[0_0_15px_rgba(251,146,60,0.3)]", ring: "ring-orange-400/30" },
};

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState("all_time");
  const [leaderboard, setLeaderboard] = useState(mockLeaderboard);
  const { user, isLoggedIn } = useAuthStore();

  useEffect(() => {
    apiGetLeaderboard(activeTab)
      .then((data) => {
        if (data && data.length) {
          // Mark current user
          const mapped = data.map((entry: any, idx: number) => ({
            ...entry,
            rank: idx + 1,
            weeklyXP: entry.weeklyXP || 0,
            isCurrentUser: isLoggedIn && user && entry.user?.id === user._id,
          }));
          setLeaderboard(mapped);
        }
      })
      .catch(() => { /* use mock */ });
  }, [activeTab, isLoggedIn, user]);

  return (
    <div className="fade-in max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold text-white flex items-center gap-3 tracking-tight min-h-[100px]">
          <Trophy className="w-7 h-7 text-amber-400" /> Leaderboard
        </h1>
        <p className="text-sm text-slate-500 mt-1 min-h-[25px]">Compete with fellow learners and climb the ranks</p>
      </div>
      <div className="flex items-center gap-6 p-1 rounded-xl  w-fit min-h-[60px]">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id ? "bg-blue-500/15 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.1)]" : "text-slate-500 hover:text-slate-300 hover:bg-white/[0.04]"}`}
            ><Icon className="w-4 h-4" />{tab.label}</button>
          );
        })}
      </div>
      <div className="grid grid-cols-3 gap-4">
        {leaderboard.slice(0, 3).map((_, idx) => {
          const order = [1, 0, 2][idx];
          const e = leaderboard[order];
          if (!e) return null;
          const style = rankStyles[e.rank] || rankStyles[3];
          return (
            <div key={e.rank} className={`flex flex-col items-center p-12 rounded-2xl bg-white/[0.03] border border-white/[0.06] ${idx === 1 ? "scale-105 border-amber-500/20 bg-amber-500/[0.03]" : ""}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold mb-3 ${style.badge}`}>{e.rank}</div>
              <div className={`w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-lg font-bold text-white ring-4 ${style.ring} mb-2`}>{e.user.displayName.charAt(0)}</div>
              <p className="text-sm font-semibold text-white">{e.user.displayName}</p>
              <p className="text-xs text-slate-500">Level {e.user.level}</p>
              <p className="text-lg font-bold text-blue-400 mt-2">{e.totalXP.toLocaleString()} XP</p>
              <div className="flex items-center gap-1 mt-1">
                <Flame className="w-3 h-3 text-orange-400" />
                <span className="text-[11px] text-orange-400">{e.streak} day streak</span>
              </div>
            </div>
          );
        })}
      </div>
      <GlassCard hover={false} className="p-0 overflow-hidden">
        <div className="grid grid-cols-[60px_1fr_100px_80px] gap-2 px-5 py-3 border-b border-white/[0.06] text-[11px] text-slate-500 uppercase tracking-wider font-semibold">
          <span>Rank</span><span>Player</span><span className="text-right">XP</span><span className="text-right">Streak</span>
        </div>
        {leaderboard.map((entry) => (
          <div key={entry.rank} className={`grid grid-cols-[60px_1fr_100px_80px] gap-2 px-5 py-3 items-center hover:bg-white/[0.03] transition-colors ${entry.isCurrentUser ? "bg-blue-500/[0.05] border-l-2 border-l-blue-500" : ""}`}>
            <span className="text-sm font-bold text-slate-400">#{entry.rank}</span>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">{entry.user.displayName.charAt(0)}</div>
              <div>
                <p className={`text-sm font-medium ${entry.isCurrentUser ? "text-blue-400" : "text-white"}`}>{entry.user.displayName}</p>
                <p className="text-[11px] text-slate-600">Lv. {entry.user.level}</p>
              </div>
            </div>
            <span className="text-sm font-semibold text-slate-300 text-right">{entry.totalXP.toLocaleString()}</span>
            <div className="flex items-center gap-1 justify-end">
              <Flame className="w-3 h-3 text-orange-400" />
              <span className="text-xs text-slate-400">{entry.streak}</span>
            </div>
          </div>
        ))}
      </GlassCard>
    </div>
  );
}
