/**
 * CS CAMPUS — Auth Guard
 * Redirects unauthenticated users to login page
 */
"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isLoggedIn, token, fetchUser } = useAuthStore();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    // Try to restore session from stored token
    if (token && !isLoggedIn) {
      fetchUser().finally(() => setChecked(true));
    } else {
      setChecked(true);
    }
  }, []);

  useEffect(() => {
    if (checked && !isLoggedIn && !token) {
      router.replace("/login");
    }
  }, [checked, isLoggedIn, token, router]);

  // Show nothing while checking auth
  if (!checked) {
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

  // Not logged in — will redirect
  if (!isLoggedIn && !token) {
    return (
      <div style={{
        minHeight: "100vh", background: "#0a0a1a",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <p style={{ fontSize: 13, color: "#64748b" }}>Redirecting to login...</p>
      </div>
    );
  }

  return <>{children}</>;
}
