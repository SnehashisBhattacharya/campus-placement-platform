/**
 * CS CAMPUS — Recommended Courses
 * 3 course cards in a horizontal row
 */
"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { mockCourses } from "@/lib/mock-data";

const categoryColors: Record<string, { bg: string; text: string }> = {
  DSA: { bg: "rgba(239,68,68,0.15)", text: "#f87171" },
  WEB: { bg: "rgba(59,130,246,0.15)", text: "#60a5fa" },
  AI: { bg: "rgba(139,92,246,0.15)", text: "#a78bfa" },
  SYSTEM: { bg: "rgba(16,185,129,0.15)", text: "#34d399" },
};

const iconEmojis: Record<string, string> = { DSA: "🧮", WEB: "</>" , AI: "🤖", SYSTEM: "⚙️" };

export default function RecommendedCourses() {
  const courses = mockCourses.filter((c) => c.isEnrolled).slice(0, 3);

  return (
    <div className="fade-in" style={{
      borderRadius: 16, padding: 24,
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.06)",
    }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Star style={{ width: 16, height: 16, color: "#fbbf24" }} />
          <h3 style={{ fontSize: 15, fontWeight: 600, color: "white" }}>Recommended for You</h3>
        </div>
        <Link href="/courses" style={{ fontSize: 12, color: "#60a5fa", textDecoration: "none" }}>View All →</Link>
      </div>

      {/* Course cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {courses.map((course, i) => {
          const cat = categoryColors[course.category] || { bg: "rgba(59,130,246,0.15)", text: "#60a5fa" };
          return (
            <div
              key={course.id}
              className={`hover-lift fade-in fade-in-delay-${Math.min(i + 1, 4)}`}
              style={{
                borderRadius: 14, padding: 20,
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                cursor: "pointer",
              }}
            >
              {/* Category badge */}
              <div style={{
                display: "inline-block", padding: "3px 10px",
                borderRadius: 6, marginBottom: 12,
                background: cat.bg, fontSize: 10, fontWeight: 700, color: cat.text, letterSpacing: 0.5,
              }}>
                {course.category}
              </div>

              {/* Icon */}
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.06)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 22, marginBottom: 12,
              }}>
                {iconEmojis[course.category] || "📚"}
              </div>

              <h4 style={{ fontSize: 14, fontWeight: 600, color: "white", marginBottom: 4, lineHeight: 1.3 }}>
                {course.title}
              </h4>
              <p style={{ fontSize: 11, color: "#64748b", marginBottom: 12 }}>
                {course.difficulty.charAt(0).toUpperCase() + course.difficulty.slice(1)}
              </p>

              {/* Progress */}
              <div style={{ width: "100%", height: 4, borderRadius: 99, background: "rgba(255,255,255,0.06)", overflow: "hidden", marginBottom: 6 }}>
                <div style={{
                  width: `${course.progress}%`, height: "100%", borderRadius: 99,
                  background: "linear-gradient(to right, #3b82f6, #60a5fa)",
                }} />
              </div>
              <span style={{ fontSize: 11, color: "#64748b" }}>{course.progress}% Complete</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
