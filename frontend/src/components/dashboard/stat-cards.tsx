/**
 * CS CAMPUS — Stat Cards
 * 4 stat cards in a row: Total XP, Level, Rank, Streak
 * Uses auth store for real data with mock fallback
 */
"use client";

import { Zap, Crown, Globe, Flame } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { mockUser } from "@/lib/mock-data";

export default function StatCards() {
  const { user, isLoggedIn } = useAuthStore();
  const u = isLoggedIn && user ? user : mockUser;

  const stats = [
    { label: "Total XP", value: u.totalXP.toLocaleString(), sub: "+150 XP today", subColor: "#10b981", icon: Zap, iconBg: "linear-gradient(135deg, rgba(59,130,246,0.2), rgba(59,130,246,0.3))", iconColor: "#60a5fa", borderColor: "rgba(59,130,246,0.2)" },
    { label: "Current Level", value: String(u.level), sub: "750 XP to next level", subColor: "#64748b", icon: Crown, iconBg: "linear-gradient(135deg, rgba(245,158,11,0.2), rgba(245,158,11,0.3))", iconColor: "#fbbf24", borderColor: "rgba(245,158,11,0.2)" },
    { label: "Global Rank", value: `#${u.rank.toLocaleString()}`, sub: "Top 12% of learners", subColor: "#a78bfa", icon: Globe, iconBg: "linear-gradient(135deg, rgba(139,92,246,0.2), rgba(139,92,246,0.3))", iconColor: "#a78bfa", borderColor: "rgba(139,92,246,0.2)" },
    { label: "Daily Streak", value: String(u.streak), sub: "Keep it up! 🔥", subColor: "#f59e0b", icon: Flame, iconBg: "linear-gradient(135deg, rgba(245,158,11,0.2), rgba(245,158,11,0.3))", iconColor: "#f59e0b", borderColor: "rgba(245,158,11,0.2)" },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className={`fade-in hover-lift fade-in-delay-${Math.min(i + 1, 4)}`}
            style={{
              borderRadius: 16, padding: 20,
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.06)",
              cursor: "default",
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: stat.iconBg, border: `1px solid ${stat.borderColor}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                <Icon style={{ width: 20, height: 20, color: stat.iconColor }} />
              </div>
              <div>
                <p style={{ fontSize: 12, color: "#64748b", marginBottom: 2 }}>{stat.label}</p>
                <p style={{ fontSize: 24, fontWeight: 700, color: "white", lineHeight: 1.1 }}>{stat.value}</p>
                <p style={{ fontSize: 12, color: stat.subColor, marginTop: 2 }}>{stat.sub}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
