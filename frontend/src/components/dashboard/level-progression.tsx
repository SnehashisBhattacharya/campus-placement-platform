/**
 * CS CAMPUS — Level Progression
 * Visual level nodes with connecting lines
 */
"use client";

import { TrendingUp, Check } from "lucide-react";

const levels = [
  { num: 1, xp: "1,000 XP", status: "completed" },
  { num: 2, xp: "1,250 XP", status: "current" },
  { num: 3, xp: "2,000 XP", status: "locked" },
  { num: 4, xp: "3,000 XP", status: "locked" },
  { num: 5, xp: "4,000 XP", status: "locked" },
];

export default function LevelProgression() {
  return (
    <div className="fade-in" style={{
      borderRadius: 16, padding: 24,
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.06)",
    }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
        <TrendingUp style={{ width: 18, height: 18, color: "#60a5fa" }} />
        <h3 style={{ fontSize: 15, fontWeight: 600, color: "white" }}>Level Progression</h3>
      </div>

      {/* Level nodes */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {levels.map((level, i) => (
          <div key={level.num} style={{ display: "flex", alignItems: "center", flex: 1 }}>
            {/* Node */}
            <div
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, position: "relative" }}
            >
              <div style={{
                width: 48, height: 48, borderRadius: 99,
                background: level.status === "completed"
                  ? "rgba(16,185,129,0.15)"
                  : level.status === "current"
                    ? "linear-gradient(135deg, #3b82f6, #2563eb)"
                    : "rgba(255,255,255,0.04)",
                border: `2px solid ${level.status === "completed" ? "#10b981" : level.status === "current" ? "#3b82f6" : "rgba(255,255,255,0.08)"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: level.status === "current" ? "0 0 20px rgba(59,130,246,0.4)" : "none",
              }}>
                {level.status === "completed" ? (
                  <Check style={{ width: 18, height: 18, color: "#10b981" }} />
                ) : (
                  <span style={{
                    fontSize: 16, fontWeight: 700,
                    color: level.status === "current" ? "white" : "#475569",
                  }}>
                    {level.num}
                  </span>
                )}
              </div>
              {level.status === "current" && (
                <span style={{ fontSize: 11, color: "#10b981", fontWeight: 600 }}>Current</span>
              )}
              <span style={{ fontSize: 11, color: "#64748b" }}>{level.xp}</span>
            </div>

            {/* Connector line */}
            {i < levels.length - 1 && (
              <div style={{
                flex: 1, height: 2, margin: "0 8px",
                marginBottom: 32,
                background: i < 1
                  ? "linear-gradient(to right, #10b981, #3b82f6)"
                  : "rgba(255,255,255,0.06)",
              }} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
