/**
 * CS CAMPUS — Dashboard Layout
 * Fixed sidebar + header shell
 * Protected by AuthGuard — redirects to login if not authenticated
 */
"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import MobileSidebar from "@/components/layout/mobile-sidebar";
import AuthGuard from "@/components/auth/auth-guard";
import { useAppStore } from "@/store/useAppStore";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const { sidebarCollapsed } = useAppStore();
  const sidebarWidth = sidebarCollapsed ? 72 : 240;

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent SSR mismatch — Zustand persist uses localStorage which isn't available on the server
  if (!mounted) {
    return (
      <div style={{
        minHeight: "100vh", background: "#0a0a1a",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <div style={{ textAlign: "center" }}>
          <div style={{
            width: 40, height: 40, border: "3px solid rgba(59,130,246,0.2)",
            borderTop: "3px solid #3b82f6", borderRadius: "50%",
            animation: "spin 0.8s linear infinite", margin: "0 auto 12px",
          }} />
          <p style={{ fontSize: 13, color: "#64748b" }}>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <AuthGuard>
      <div style={{ minHeight: "100vh", background: "#0a0a1a" }}>
        <Sidebar />
        <MobileSidebar />

        <div
          style={{
            marginLeft: sidebarWidth,
            transition: "margin-left 0.3s ease",
          }}
        >
          <Header />
          <main style={{ padding: "20px 24px", minHeight: "calc(100vh - 64px)" }}>
            {children}
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
