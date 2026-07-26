/**
 * CS CAMPUS — Settings Page
 */
"use client";

import { Settings as SettingsIcon, Bell, Moon, Shield, LogOut, User } from "lucide-react";
import GlassCard from "@/components/ui/glass-card";

export default function SettingsPage() {
  return (
    <div className="fade-in max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold text-white flex items-center gap-3 tracking-tight min-h-[100px]">
          <SettingsIcon className="w-7 h-7 text-slate-400" /> Settings
        </h1>
        <p className="text-sm text-slate-500 mt-1 min-h-[50px]">Manage your account preferences</p>
      </div>
      {[
        { title: "Profile", icon: User, items: [
          { label: "Display Name", value: "Snehasish", type: "text" },
          { label: "Email", value: "snehasish@cscampus.com", type: "text" },
          { label: "Bio", value: "CS student passionate about coding", type: "text" },
        ]},
        { title: "Notifications", icon: Bell, items: [
          { label: "Quest Reminders", value: true, type: "toggle" },
          { label: "Streak Alerts", value: true, type: "toggle" },
          { label: "Leaderboard Updates", value: false, type: "toggle" },
          { label: "New Course Alerts", value: true, type: "toggle" },
        ]},
        { title: "Appearance", icon: Moon, items: [
          { label: "Dark Mode", value: true, type: "toggle" },
          { label: "Reduce Animations", value: false, type: "toggle" },
        ]},
        { title: "Privacy", icon: Shield, items: [
          { label: "Show on Leaderboard", value: true, type: "toggle" },
          { label: "Public Profile", value: true, type: "toggle" },
        ]},
      ].map((section, sIdx) => (
        <GlassCard key={sIdx} hover={false} className="p-6">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
            <section.icon className="w-4 h-4 text-blue-400" /> {section.title}
          </h3>
          <div className="space-y-4">
            {section.items.map((item, iIdx) => (
              <div key={iIdx} className="flex items-center justify-between py-2 min-h-[40px]">
                <span className="text-sm text-slate-300">{item.label}</span>
                {item.type === "toggle" ? (
                  <button className={`w-10 h-5 rounded-full transition-all relative ${item.value ? "bg-blue-500" : "bg-white/[0.1]"}`}>
                    <div className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-all ${item.value ? "left-5.5" : "left-0.5"}`} />
                  </button>
                ) : (
                  <span className="text-sm text-slate-500">{String(item.value)}</span>
                )}
              </div>
            ))}
          </div>
        </GlassCard>
      ))}
      <GlassCard hover={false} className="p-6 border-red-500/20">
        <h3 className="text-sm font-semibold text-red-400 flex items-center gap-2 mb-4">
          <LogOut className="w-4 h-4" /> Danger Zone
        </h3>
        <button className="px-5 py-2 rounded-xl bg-red-500/15 text-red-400 text-xs font-semibold border border-red-500/20 hover:bg-red-500/25 transition-all">
          Sign Out
        </button>
      </GlassCard>
    </div>
  );
}
