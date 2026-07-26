/**
 * CS CAMPUS — Register Page
 * Wired to backend auth API — clean, spacious layout
 */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Zap, Mail, Lock, User, Loader2 } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";

export default function RegisterPage() {
  const router = useRouter();
  const { register, isLoading, error, clearError } = useAuthStore();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName || !email || !password) return;
    if (password.length < 6) return;
    try {
      await register(email, password, displayName);
      router.push("/dashboard");
    } catch {
      // error is set in store
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a1a",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden",
      padding: "24px",
    }}>
      {/* Background glows */}
      <div style={{ position: "absolute", top: "20%", left: "25%", width: 400, height: 400, background: "rgba(139,92,246,0.08)", borderRadius: "50%", filter: "blur(120px)" }} />
      <div style={{ position: "absolute", bottom: "20%", right: "25%", width: 350, height: 350, background: "rgba(59,130,246,0.08)", borderRadius: "50%", filter: "blur(100px)" }} />

      <div className="fade-in" style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 440 }}>
        {/* Card */}
        <div style={{
          borderRadius: 24,
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.06)",
          padding: "48px 40px",
          boxShadow: "0 0 60px rgba(0,0,0,0.3)",
        }}>
          {/* Logo */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 32 }}>
            <div style={{
              width: 64, height: 64, borderRadius: 16,
              background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
              display: "flex", alignItems: "center", justifyContent: "center",
              marginBottom: 16,
              boxShadow: "0 0 40px rgba(59,130,246,0.3)",
            }}>
              <Zap style={{ width: 32, height: 32, color: "white" }} />
            </div>
            <h1 style={{ fontSize: 28, fontWeight: 700, color: "white", letterSpacing: -0.5 }}>
              Campus<span style={{ color: "#60a5fa" }}>XP</span>
            </h1>
            <p style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>Level Up. Get Placed.</p>
          </div>

          {/* Title */}
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, color: "white", marginBottom: 6 }}>Create Account</h2>
            <p style={{ fontSize: 14, color: "#64748b" }}>Start your placement preparation journey</p>
          </div>

          {/* Error */}
          {error && (
            <div style={{
              marginBottom: 20, padding: "12px 16px", borderRadius: 12,
              background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)",
              color: "#f87171", fontSize: 13, textAlign: "center",
            }}>
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ position: "relative" }}>
              <User style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", width: 16, height: 16, color: "#475569" }} />
              <input
                type="text"
                placeholder="Your full name"
                value={displayName}
                onChange={(e) => { setDisplayName(e.target.value); clearError(); }}
                style={{
                  width: "100%", padding: "14px 16px 14px 44px", borderRadius: 12,
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                  fontSize: 14, color: "#e2e8f0", outline: "none",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <div style={{ position: "relative" }}>
              <Mail style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", width: 16, height: 16, color: "#475569" }} />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); clearError(); }}
                style={{
                  width: "100%", padding: "14px 16px 14px 44px", borderRadius: 12,
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                  fontSize: 14, color: "#e2e8f0", outline: "none",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <div style={{ position: "relative" }}>
              <Lock style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", width: 16, height: 16, color: "#475569" }} />
              <input
                type="password"
                placeholder="Password (min 6 characters)"
                value={password}
                onChange={(e) => { setPassword(e.target.value); clearError(); }}
                style={{
                  width: "100%", padding: "14px 16px 14px 44px", borderRadius: 12,
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                  fontSize: 14, color: "#e2e8f0", outline: "none",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              style={{
                width: "100%", padding: "14px", borderRadius: 12, border: "none",
                background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                color: "white", fontSize: 15, fontWeight: 600, cursor: "pointer",
                marginTop: 6,
                boxShadow: "0 0 25px rgba(59,130,246,0.3)",
                opacity: isLoading ? 0.6 : 1,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              }}
            >
              {isLoading ? (
                <><Loader2 style={{ width: 18, height: 18, animation: "spin 0.8s linear infinite" }} /> Creating account...</>
              ) : "Create Account"}
            </button>
          </form>

          {/* Sign in link */}
          <p style={{ textAlign: "center", fontSize: 14, color: "#64748b", marginTop: 24 }}>
            Already have an account?{" "}
            <Link href="/login" style={{ color: "#60a5fa", fontWeight: 600, textDecoration: "none" }}>
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
