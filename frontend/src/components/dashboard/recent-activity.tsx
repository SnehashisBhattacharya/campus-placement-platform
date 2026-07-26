/**
 * CS CAMPUS — Recent Activity Feed
 * Fetches from backend API, falls back to mock data
 */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { mockActivity } from "@/lib/mock-data";
import { apiGetActivity } from "@/lib/api";
import { useAuthStore } from "@/store/useAuthStore";

const typeColors: Record<string, { bg: string; text: string }> = {
  xp_gain: { bg: "rgba(59,130,246,0.15)", text: "#60a5fa" },
  course_complete: { bg: "rgba(251,191,36,0.15)", text: "#fbbf24" },
  streak: { bg: "rgba(245,158,11,0.15)", text: "#f59e0b" },
  project: { bg: "rgba(139,92,246,0.15)", text: "#a78bfa" },
  quest_complete: { bg: "rgba(16,185,129,0.15)", text: "#10b981" },
  achievement: { bg: "rgba(251,191,36,0.15)", text: "#fbbf24" },
  level_up: { bg: "rgba(59,130,246,0.15)", text: "#60a5fa" },
};

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours} hours ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days > 1 ? "s" : ""} ago`;
}

export default function RecentActivity() {
  const { isLoggedIn } = useAuthStore();
  const [activity, setActivity] = useState(mockActivity);

  useEffect(() => {
    if (isLoggedIn) {
      apiGetActivity()
        .then((data) => { if (data && data.length) setActivity(data); })
        .catch(() => { /* use mock */ });
    }
  }, [isLoggedIn]);

  return (
    <div className="fade-in" style={{
      borderRadius: 16, padding: 24,
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.06)",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: "white" }}>Recent Activity</h3>
        <Link href="/profile" style={{ fontSize: 12, color: "#60a5fa", textDecoration: "none" }}>View All →</Link>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {activity.map((item: any) => {
          const colors = typeColors[item.type] || { bg: "rgba(255,255,255,0.05)", text: "#94a3b8" };
          return (
            <div key={item.id || item._id} style={{
              display: "flex", alignItems: "flex-start", gap: 12,
              padding: 12, borderRadius: 12,
              background: "rgba(255,255,255,0.02)",
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                background: colors.bg, border: `1px solid ${colors.text}33`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 14, fontWeight: 700, color: colors.text,
              }}>{item.icon}</div>
              <div>
                <p style={{ fontSize: 12, fontWeight: 500, color: "#e2e8f0", marginBottom: 2, lineHeight: 1.3 }}>{item.title}</p>
                <p style={{ fontSize: 12, fontWeight: 600, color: "#10b981" }}>+{item.xpAmount} XP</p>
                <p style={{ fontSize: 10, color: "#64748b", marginTop: 2 }}>{timeAgo(item.createdAt)}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
