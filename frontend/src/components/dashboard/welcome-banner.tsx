/**
 * CS CAMPUS — Welcome Banner
 * Hero section matching reference design
 */
"use client";

import { mockUser } from "@/lib/mock-data";
import { useAuthStore } from "@/store/useAuthStore";

export default function WelcomeBanner() {
  const { user, isLoggedIn } = useAuthStore();
  const displayUser = isLoggedIn && user ? user : mockUser;
  const currentXP = displayUser.totalXP;
  const maxXP = 2000;
  const pct = (currentXP / maxXP) * 100;

  return (
    <div
      className="fade-in"
      style={{
        position: "relative", overflow: "hidden", borderRadius: 16,
        background: "linear-gradient(135deg, #0f1a3a, #141840, #1a1050)",
        border: "1px solid rgba(255,255,255,0.06)",
        padding: "32px 32px",
        minHeight: 160,
      }}
    >
      {/* Background glows */}
      <div style={{ position: "absolute", top: -20, right: -20, width: 200, height: 200, background: "rgba(59,130,246,0.1)", borderRadius: "50%", filter: "blur(60px)" }} />
      <div style={{ position: "absolute", bottom: -20, right: 80, width: 150, height: 150, background: "rgba(139,92,246,0.08)", borderRadius: "50%", filter: "blur(50px)" }} />

      {/* Illustration silhouette */}
      <div style={{ position: "absolute", right: 24, bottom: 0, width: 180, height: 140, opacity: 0.15, background: "linear-gradient(to top, rgba(139,92,246,0.3), transparent)", borderRadius: "50% 50% 0 0" }} />

      <div style={{ position: "relative", zIndex: 1 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: "white", marginBottom: 4 }}>
          Welcome back, {displayUser.displayName}! 👋
        </h2>
        <p style={{ fontSize: 14, color: "#94a3b8", marginBottom: 24 }}>
          Keep learning, keep building, keep leveling up!
        </p>

        {/* Level progress bar */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, maxWidth: 500 }}>
          <div style={{
            width: 48, height: 48, borderRadius: 12, flexShrink: 0,
            background: "linear-gradient(135deg, #3b82f6, #2563eb)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 20px rgba(59,130,246,0.3)",
          }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: "white" }}>Lv. {displayUser.level}</span>
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: "#94a3b8" }}>{currentXP.toLocaleString()} / {maxXP.toLocaleString()} XP</span>
              <span style={{ fontSize: 12, color: "#64748b" }}>Lv. {displayUser.level + 1}</span>
            </div>
            <div style={{ width: "100%", height: 10, borderRadius: 99, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
              <div
                style={{
                  height: "100%", borderRadius: 99,
                  width: `${pct}%`,
                  background: "linear-gradient(to right, #3b82f6, #60a5fa)",
                  boxShadow: "0 0 12px rgba(59,130,246,0.5)",
                  transition: "width 1s ease",
                }}
              />
            </div>
            <p style={{ fontSize: 11, color: "#64748b", marginTop: 4 }}>
              {(maxXP - currentXP).toLocaleString()} XP to reach Level {displayUser.level + 1}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
