/**
 * CS CAMPUS — Today's Quests Widget
 * Quest list with progress bars
 */
"use client";

import Link from "next/link";
import { mockQuests } from "@/lib/mock-data";

export default function TodaysQuests() {
  const completed = mockQuests.filter((q) => q.isCompleted).length;
  const topQuests = mockQuests.slice(0, 3);

  return (
    <div className="fade-in" style={{
      borderRadius: 16, padding: 20,
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.06)",
    }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: "white" }}>Today&apos;s Quests</h3>
        <span style={{ fontSize: 12, fontWeight: 600, color: "#10b981" }}>{completed}/{mockQuests.length} Completed</span>
      </div>

      {/* Quest items */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {topQuests.map((quest) => {
          const pct = (quest.progress / quest.maxProgress) * 100;
          const isComplete = quest.isCompleted;
          return (
            <div key={quest.id}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: 99,
                    background: isComplete ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.04)",
                    border: `1px solid ${isComplete ? "rgba(16,185,129,0.3)" : "rgba(255,255,255,0.08)"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 10,
                  }}>
                    {isComplete ? "✓" : "○"}
                  </div>
                  <span style={{
                    fontSize: 13, fontWeight: 500,
                    color: isComplete ? "#64748b" : "white",
                    textDecoration: isComplete ? "line-through" : "none",
                  }}>
                    {quest.title}
                  </span>
                </div>
                <span style={{ fontSize: 11, color: "#64748b" }}>{quest.progress}/{quest.maxProgress}</span>
              </div>
              <div style={{ width: "100%", height: 4, borderRadius: 99, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                <div
                  style={{
                    height: "100%", borderRadius: 99,
                    width: `${pct}%`,
                    transition: "width 0.8s ease",
                    background: isComplete
                      ? "linear-gradient(to right, #10b981, #34d399)"
                      : "linear-gradient(to right, #3b82f6, #60a5fa)",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <Link href="/quests" style={{
        display: "block", textAlign: "center", marginTop: 16,
        fontSize: 12, color: "#60a5fa", textDecoration: "none", fontWeight: 500,
      }}>
        View All Quests →
      </Link>
    </div>
  );
}
