/**
 * CS CAMPUS — Profile Page
 * Uses auth store for real user data, falls back to mock
 */
"use client";

import { useEffect, useState } from "react";
import { UserCircle, Trophy, Flame, Zap, Award, Calendar } from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import ProgressBar from "@/components/ui/progress-bar";
import { mockUser, mockAchievements } from "@/lib/mock-data";
import { useAuthStore } from "@/store/useAuthStore";
import { apiGetAchievements } from "@/lib/api";

export default function ProfilePage() {
  const { user, isLoggedIn } = useAuthStore();
  const displayUser = isLoggedIn && user ? user : mockUser;
  const [achievements, setAchievements] = useState(mockAchievements);

  useEffect(() => {
    if (isLoggedIn) {
      apiGetAchievements()
        .then((data) => { if (data && data.length) setAchievements(data); })
        .catch(() => { /* use mock */ });
    }
  }, [isLoggedIn]);

  return (
    <div className="fade-in max-w-4xl mx-auto space-y-6 flex flex-col gap-6">
      <GlassCard hover={false} className="p-8">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-3xl font-bold text-white ring-4 ring-blue-500/20 shadow-[0_0_30px_rgba(59,130,246,0.3)]">
            {displayUser.displayName.charAt(0)}
          </div>
          <div className="text-center sm:text-left flex-1">
            <h1 className="text-2xl font-bold text-white">{displayUser.displayName}</h1>
            <p className="text-sm text-slate-500">{displayUser.email}</p>
            <div className="flex items-center gap-4 mt-3 justify-center sm:justify-start">
              <span className="px-3 py-1 rounded-lg bg-blue-500/15 text-blue-400 text-xs font-semibold">Level {displayUser.level}</span>
              <span className="px-3 py-1 rounded-lg bg-purple-500/15 text-purple-400 text-xs font-semibold">#{displayUser.rank} Global</span>
              <span className="px-3 py-1 rounded-lg bg-orange-500/15 text-orange-400 text-xs font-semibold flex items-center gap-1">
                <Flame className="w-3 h-3" /> {displayUser.streak} days
              </span>
            </div>
          </div>
          <button className="px-5 py-2.5 rounded-xl bg-blue-500/15 text-blue-400 text-sm font-semibold border border-blue-500/20 hover:bg-blue-500/25 transition-all">Edit Profile</button>
        </div>
      </GlassCard>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 ">
        {[
          { icon: Zap, label: "Total XP", value: displayUser.totalXP.toLocaleString(), color: "text-blue-400" },
          { icon: Trophy, label: "Achievements", value: `${achievements.filter((a: any) => a.isUnlocked).length}/${achievements.length}`, color: "text-amber-400" },
          { icon: Award, label: "Badges", value: displayUser.badges.length.toString(), color: "text-purple-400" },
          { icon: Calendar, label: "Joined", value: "Sep 2025", color: "text-emerald-400" },
        ].map((stat, i) => (
          <GlassCard key={i} hover={false} padding="sm" className="flex items-center gap-3 p-4">
            <stat.icon className={`w-5 h-5 ${stat.color}`} />
            <div>
              <p className="text-lg font-bold text-white">{stat.value}</p>
              <p className="text-[11px] text-slate-500">{stat.label}</p>
            </div>
          </GlassCard>
        ))}
      </div>
      <GlassCard hover={false} className="p-6">
        <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
          <Award className="w-4 h-4 text-purple-400 min-h-[30px]" /> Badges
        </h3>
        <div className="flex gap-4 flex-wrap">
          {displayUser.badges.map((badge: any) => (
            <div key={badge.id || badge.name} className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] w-24 hover-lift">
              <span className="text-2xl">{badge.icon}</span>
              <span className="text-[11px] text-slate-300 text-center font-medium">{badge.name}</span>
              <span className="text-[9px] text-slate-600 capitalize">{badge.rarity}</span>
            </div>
          ))}
        </div>
      </GlassCard>
      <GlassCard hover={false} className="p-6">
        <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
          <Trophy className="w-4 h-4 text-amber-400 min-h-[40px]" /> Achievements
        </h3>
        <div className="space-y-3">
          {achievements.map((ach: any) => (
            <div key={ach.id || ach.achievementId} className={`flex items-center gap-4 p-4 rounded-xl transition-all ${ach.isUnlocked ? "bg-emerald-500/[0.03] border border-emerald-500/15" : "bg-white/[0.02] border border-white/[0.06] opacity-60 "}`}>
              <span className="text-2xl">{ach.icon}</span>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-white">{ach.title}</h4>
                <p className="text-xs text-slate-500">{ach.description}</p>
                {!ach.isUnlocked && <ProgressBar value={ach.progress} max={ach.maxProgress} color="blue" size="sm" className="mt-2 max-w-48" />}
              </div>
              <span className="text-xs font-semibold text-blue-400">+{ach.xpReward} XP</span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
