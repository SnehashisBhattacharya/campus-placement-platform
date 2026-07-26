/**
 * CS CAMPUS — Leaderboard Preview
 * Top 4 ranked users — fetches from API with mock fallback
 */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { mockLeaderboard } from "@/lib/mock-data";
import { apiGetLeaderboard } from "@/lib/api";
import { useAuthStore } from "@/store/useAuthStore";

const rankColors = ["#fbbf24", "#94a3b8", "#cd7f32", "#60a5fa"];
const rankBgs = ["rgba(251,191,36,0.15)", "rgba(148,163,184,0.1)", "rgba(205,127,50,0.1)", "rgba(59,130,246,0.1)"];

export default function LeaderboardPreview() {
  const { user, isLoggedIn } = useAuthStore();
  const [leaderboard, setLeaderboard] = useState(mockLeaderboard);

  useEffect(() => {
    apiGetLeaderboard()
      .then((data) => {
        if (data && data.length) {
          const mapped = data.map((entry: any, idx: number) => ({
            ...entry,
            rank: idx + 1,
            isCurrentUser: isLoggedIn && user && entry.user?.id === user._id,
          }));
          setLeaderboard(mapped);
        }
      })
      .catch(() => { /* use mock */ });
  }, [isLoggedIn, user]);

  return (
    <div className="fade-in" style={{
      borderRadius: 16, padding: 20,
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.06)",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: "white" }}>Leaderboard</h3>
        <Link href="/leaderboard" style={{ fontSize: 12, color: "#60a5fa", textDecoration: "none" }}>View All →</Link>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {leaderboard.slice(0, 4).map((entry: any, i: number) => (
          <div
            key={entry.rank}
            style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "10px 12px", borderRadius: 12,
              background: entry.isCurrentUser ? "rgba(59,130,246,0.08)" : "transparent",
              border: entry.isCurrentUser ? "1px solid rgba(59,130,246,0.15)" : "1px solid transparent",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 24, height: 24, borderRadius: 99,
                background: rankBgs[i] || "rgba(255,255,255,0.04)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, fontWeight: 700, color: rankColors[i] || "#64748b",
              }}>{entry.rank}</div>
              <div style={{
                width: 28, height: 28, borderRadius: 8,
                background: `hsl(${entry.rank * 60}, 60%, 40%)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, fontWeight: 600, color: "white",
              }}>{entry.user.displayName.charAt(0)}</div>
              <span style={{
                fontSize: 13, fontWeight: entry.isCurrentUser ? 600 : 400,
                color: entry.isCurrentUser ? "#60a5fa" : "#cbd5e1",
              }}>{entry.user.displayName}</span>
            </div>
            <span style={{
              fontSize: 13, fontWeight: 600,
              color: entry.isCurrentUser ? "#60a5fa" : "#94a3b8",
            }}>{entry.totalXP.toLocaleString()} XP</span>
          </div>
        ))}
      </div>
    </div>
  );
}
