/**
 * CS CAMPUS — Sidebar Navigation
 * Collapsible sidebar with active indicators
 */
"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useAppStore } from "@/store/useAppStore";
import {
  LayoutDashboard, Map, BookOpen, Lightbulb, FolderKanban,
  Swords, Trophy, MessageSquare, Briefcase, GraduationCap,
  UserCircle, Settings, ChevronLeft, Zap,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Roadmap", href: "/roadmap", icon: Map },
  { label: "Courses", href: "/courses", icon: BookOpen },
  { label: "Projects", href: "/projects", icon: FolderKanban },
  { label: "Skills", href: "/skills", icon: Lightbulb },
  { label: "Quests", href: "/quests", icon: Swords },
  { label: "Leaderboard", href: "/leaderboard", icon: Trophy },
  { label: "Chat Mentor", href: "/chat", icon: MessageSquare },
  { label: "Internships", href: "/internships", icon: Briefcase },
  { label: "Placements", href: "/placements", icon: GraduationCap },
  { label: "Profile", href: "/profile", icon: UserCircle },
  { label: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, setSidebarCollapsed } = useAppStore();
  const w = sidebarCollapsed ? 72 : 240;

  return (
    <aside style={{
      position: "fixed", left: 0, top: 0, bottom: 0, width: w,
      background: "rgba(10,10,26,0.97)",
      borderRight: "1px solid rgba(255,255,255,0.06)",
      display: "flex", flexDirection: "column", zIndex: 40,
      transition: "width 0.3s ease", overflowX: "hidden",
    }}>
      {/* Logo */}
      <div style={{
        display: "flex", alignItems: "center", gap: 12, padding: "0 16px",
        height: 64, borderBottom: "1px solid rgba(255,255,255,0.06)", flexShrink: 0,
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        }}>
          <Zap style={{ width: 20, height: 20, color: "white" }} />
        </div>
        {!sidebarCollapsed && (
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 700, color: "white", lineHeight: 1.2 }}>
              CS <span style={{ color: "#60a5fa" }}>CAMPUS</span>
            </h1>
            <p style={{ fontSize: 10, color: "#64748b", letterSpacing: 0.5 }}>Level Up. Get Placed.</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, overflowY: "auto", padding: "12px 8px" }}>
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} style={{ textDecoration: "none" }}>
              <div style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: sidebarCollapsed ? "10px 0" : "10px 14px",
                justifyContent: sidebarCollapsed ? "center" : "flex-start",
                borderRadius: 12, marginBottom: 2,
                background: isActive ? "rgba(59,130,246,0.15)" : "transparent",
                color: isActive ? "#60a5fa" : "#94a3b8",
                transition: "all 0.2s", cursor: "pointer", position: "relative",
              }}
              onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.color = isActive ? "#60a5fa" : "#e2e8f0"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = isActive ? "rgba(59,130,246,0.15)" : "transparent"; e.currentTarget.style.color = isActive ? "#60a5fa" : "#94a3b8"; }}
              >
                {isActive && (
                  <div style={{
                    position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)",
                    width: 3, height: 24, borderRadius: "0 4px 4px 0",
                    background: "#60a5fa", boxShadow: "0 0 12px rgba(59,130,246,0.6)",
                  }} />
                )}
                <Icon style={{ width: 20, height: 20, flexShrink: 0 }} />
                {!sidebarCollapsed && (
                  <span style={{ fontSize: 14, fontWeight: 500, whiteSpace: "nowrap" }}>{item.label}</span>
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Milestone card */}
      {!sidebarCollapsed && (
        <div style={{
          margin: "0 8px 8px", padding: 16, borderRadius: 12,
          background: "linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.1))",
          border: "1px solid rgba(255,255,255,0.06)",
        }}>
          <p style={{ fontSize: 11, color: "#60a5fa", fontWeight: 600, marginBottom: 4 }}>Next Milestone</p>
          <p style={{ fontSize: 12, color: "#cbd5e1", marginBottom: 8 }}>Complete 3 DSA Problems</p>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
            <span style={{ fontSize: 10, color: "#64748b" }}>2/3</span>
            <span style={{ fontSize: 10, color: "#10b981" }}>✓</span>
          </div>
          <div style={{ width: "100%", height: 6, borderRadius: 99, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
            <div style={{ width: "66%", height: "100%", borderRadius: 99, background: "linear-gradient(to right, #10b981, #34d399)", transition: "width 1s ease" }} />
          </div>
          <Link href="/quests" style={{ fontSize: 11, color: "#94a3b8", marginTop: 8, display: "inline-block", textDecoration: "none" }}>
            View All Quests →
          </Link>
        </div>
      )}

      {/* Collapse button */}
      <button
        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          height: 40, borderTop: "1px solid rgba(255,255,255,0.06)",
          color: "#64748b", background: "transparent", border: "none", cursor: "pointer",
        }}
      >
        <div style={{ transform: sidebarCollapsed ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.3s" }}>
          <ChevronLeft style={{ width: 16, height: 16 }} />
        </div>
      </button>
    </aside>
  );
}
