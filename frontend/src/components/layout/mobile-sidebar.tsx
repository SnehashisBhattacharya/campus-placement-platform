/**
 * CS CAMPUS — Mobile Sidebar Overlay
 * Responsive sidebar drawer for mobile devices
 */
"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { X, Zap, LayoutDashboard, Map, BookOpen, FolderKanban, Lightbulb, Swords, Trophy, MessageSquare, Briefcase, GraduationCap, UserCircle, Settings } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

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

export default function MobileSidebar() {
  const pathname = usePathname();
  const { sidebarOpen, setSidebarOpen } = useAppStore();

  if (!sidebarOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={() => setSidebarOpen(false)}
        className="fixed inset-0 z-50 bg-black/60 lg:hidden"
        style={{ transition: "opacity 0.3s" }}
      />
      {/* Drawer */}
      <div
        className="fixed left-0 top-0 bottom-0 w-[260px] z-50 bg-[#0a0a1a] border-r border-white/[0.06] lg:hidden"
        style={{ transition: "transform 0.3s ease" }}
      >
        <div className="flex items-center justify-between px-5 h-16 border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-lg font-bold text-white">Campus<span className="text-blue-400">XP</span></h1>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>
        <nav className="py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)}>
                <div className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all",
                  isActive ? "bg-blue-500/15 text-blue-400" : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]"
                )}>
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
