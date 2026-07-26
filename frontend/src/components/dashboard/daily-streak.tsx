/**
 * CS CAMPUS — Daily Streak Widget
 * 7-day streak tracker with flame icons
 */
"use client";

import { Flame } from "lucide-react";
import { mockWeeklyStreak } from "@/lib/mock-data";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function DailyStreak() {
  return (
    <div className="fade-in" style={{
      borderRadius: 16, padding: 20,
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.06)",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: "white" }}>Daily Streak</h3>
        <span style={{ fontSize: 14, fontWeight: 700, color: "#10b981" }}>7 Days</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {days.map((day, i) => {
          const isActive = mockWeeklyStreak[i];
          const isToday = i === 6;
          return (
            <div key={day} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 99,
                background: isActive ? "rgba(245,158,11,0.15)" : "rgba(255,255,255,0.04)",
                border: `2px solid ${isActive ? "rgba(245,158,11,0.4)" : "rgba(255,255,255,0.06)"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: isToday ? "0 0 12px rgba(245,158,11,0.3)" : "none",
              }}>
                {isActive ? (
                  <Flame style={{ width: 14, height: 14, color: "#f59e0b" }} />
                ) : (
                  <div style={{ width: 8, height: 8, borderRadius: 99, background: "rgba(255,255,255,0.1)" }} />
                )}
              </div>
              <span style={{ fontSize: 10, fontWeight: isToday ? 700 : 400, color: isToday ? "#f59e0b" : "#64748b" }}>{day}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
