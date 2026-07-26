/**
 * CS CAMPUS — Top Header Bar
 * Search, streak, notifications, user avatar with dropdown menu
 * Uses auth store for real user data
 */
"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Search, Bell, Flame, Command, Menu, ChevronDown,
  LogOut, UserCircle, Settings, GraduationCap, Briefcase, HelpCircle,
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { useAuthStore } from "@/store/useAuthStore";

export default function Header() {
  const { notificationCount, setSidebarOpen } = useAppStore();
  const { user, isLoggedIn, logout } = useAuthStore();
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    setDropdownOpen(false);
    logout();
    router.push("/login");
  };

  const displayName = user?.displayName || "Guest";
  const displayLevel = user?.level || 1;
  const displayStreak = user?.streak || 0;

  const menuItems = [
    { label: "Profile", icon: UserCircle, href: "/profile" },
    { label: "College", icon: GraduationCap, href: "/placements" },
    { label: "Internships", icon: Briefcase, href: "/internships" },
    { label: "Settings", icon: Settings, href: "/settings" },
    { label: "Help & Support", icon: HelpCircle, href: "#" },
  ];

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 30,
      height: 64, display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 24px",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
      background: "rgba(10,10,26,0.85)",
      backdropFilter: "blur(20px)",
    }}>
      {/* Mobile menu */}
      <button onClick={() => setSidebarOpen(true)} style={{ display: "none", background: "none", border: "none", color: "#94a3b8", cursor: "pointer" }}>
        <Menu style={{ width: 20, height: 20 }} />
      </button>

      {/* Search */}
      <div style={{ flex: 1, maxWidth: 420 }}>
        <div style={{ position: "relative" }}>
          <Search style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", width: 16, height: 16, color: "#64748b" }} />
          <input
            type="text"
            placeholder="Search for courses, skills, projects..."
            style={{
              width: "100%", padding: "8px 72px 8px 40px", borderRadius: 12,
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)",
              fontSize: 13, color: "#cbd5e1", outline: "none",
            }}
          />
          <div style={{
            position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
            display: "flex", alignItems: "center", gap: 4,
            padding: "2px 6px", borderRadius: 6,
            background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)",
          }}>
            <Command style={{ width: 12, height: 12, color: "#64748b" }} />
            <span style={{ fontSize: 11, color: "#64748b", fontWeight: 500 }}>K</span>
          </div>
        </div>
      </div>

      {/* Right section */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginLeft: 16 }}>
        {/* Streak */}
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          padding: "6px 12px", borderRadius: 10,
          background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)",
        }}>
          <Flame style={{ width: 16, height: 16, color: "#f59e0b" }} className="fire-animation" />
          <span style={{ fontSize: 14, fontWeight: 700, color: "#f59e0b" }}>{displayStreak}</span>
          <span style={{ fontSize: 12, color: "rgba(245,158,11,0.7)" }}>Day Streak</span>
        </div>

        {/* Notifications */}
        <button style={{
          position: "relative", padding: 8, borderRadius: 12,
          background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)",
          cursor: "pointer", color: "#94a3b8",
        }}>
          <Bell style={{ width: 18, height: 18 }} />
          {notificationCount > 0 && (
            <span style={{
              position: "absolute", top: -4, right: -4,
              width: 18, height: 18, borderRadius: 99,
              background: "#ef4444", fontSize: 10, fontWeight: 700, color: "white",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 0 8px rgba(239,68,68,0.5)",
            }}>
              {notificationCount}
            </span>
          )}
        </button>

        {/* User + Dropdown */}
        <div ref={dropdownRef} style={{ position: "relative" }}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "4px 8px 4px 12px", borderRadius: 12,
              background: dropdownOpen ? "rgba(255,255,255,0.06)" : "transparent",
              border: "none", cursor: "pointer",
              transition: "background 0.2s",
            }}
          >
            <div style={{ textAlign: "right" }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", margin: 0 }}>{displayName}</p>
              <p style={{ fontSize: 11, color: "#64748b", margin: 0 }}>Level {displayLevel}</p>
            </div>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 14, fontWeight: 700, color: "white",
              border: "2px solid rgba(255,255,255,0.1)",
            }}>
              {displayName.charAt(0).toUpperCase()}
            </div>
            <ChevronDown style={{
              width: 14, height: 14, color: "#64748b",
              transform: dropdownOpen ? "rotate(180deg)" : "rotate(0)",
              transition: "transform 0.2s",
            }} />
          </button>

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div style={{
              position: "absolute", top: "calc(100% + 8px)", right: 0,
              width: 220, borderRadius: 16,
              background: "rgba(15,15,30,0.98)",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
              backdropFilter: "blur(20px)",
              overflow: "hidden",
              animation: "fadeIn 0.15s ease",
            }}>
              {/* User Info */}
              <div style={{
                padding: "16px 16px 12px",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 16, fontWeight: 700, color: "white",
                  }}>
                    {displayName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: "white", margin: 0 }}>{displayName}</p>
                    <p style={{ fontSize: 11, color: "#64748b", margin: 0 }}>{user?.email || ""}</p>
                  </div>
                </div>
                <div style={{
                  display: "flex", gap: 8, marginTop: 10,
                }}>
                  <span style={{
                    padding: "2px 8px", borderRadius: 6,
                    background: "rgba(59,130,246,0.15)", color: "#60a5fa",
                    fontSize: 10, fontWeight: 600,
                  }}>Lv. {displayLevel}</span>
                  <span style={{
                    padding: "2px 8px", borderRadius: 6,
                    background: "rgba(16,185,129,0.15)", color: "#10b981",
                    fontSize: 10, fontWeight: 600,
                  }}>{user?.totalXP?.toLocaleString() || 0} XP</span>
                </div>
              </div>

              {/* Menu Items */}
              <div style={{ padding: "6px" }}>
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setDropdownOpen(false)}
                      style={{
                        display: "flex", alignItems: "center", gap: 10,
                        padding: "10px 12px", borderRadius: 10,
                        color: "#cbd5e1", fontSize: 13, fontWeight: 500,
                        textDecoration: "none",
                        transition: "background 0.15s",
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                    >
                      <Icon style={{ width: 16, height: 16, color: "#94a3b8" }} />
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              {/* Sign Out */}
              <div style={{
                padding: "6px", borderTop: "1px solid rgba(255,255,255,0.06)",
              }}>
                <button
                  onClick={handleLogout}
                  style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "10px 12px", borderRadius: 10,
                    width: "100%", border: "none", cursor: "pointer",
                    background: "transparent", color: "#ef4444",
                    fontSize: 13, fontWeight: 500,
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(239,68,68,0.08)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                >
                  <LogOut style={{ width: 16, height: 16 }} />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
