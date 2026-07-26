/**
 * CS CAMPUS — Dashboard Page
 */
"use client";

import WelcomeBanner from "@/components/dashboard/welcome-banner";
import StatCards from "@/components/dashboard/stat-cards";
import LevelProgression from "@/components/dashboard/level-progression";
import RecommendedCourses from "@/components/dashboard/recommended-courses";
import RecentActivity from "@/components/dashboard/recent-activity";
import DailyStreak from "@/components/dashboard/daily-streak";
import TodaysQuests from "@/components/dashboard/todays-quests";
import LeaderboardPreview from "@/components/dashboard/leaderboard-preview";

export default function DashboardPage() {
  return (
    <div className="fade-in" style={{ maxWidth: 1400, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 20, marginBottom: 20 }}>
        <WelcomeBanner />
        <DailyStreak />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 20, marginBottom: 20 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <StatCards />
          <LevelProgression />
        </div>
        <TodaysQuests />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 20, marginBottom: 20 }}>
        <RecommendedCourses />
        <LeaderboardPreview />
      </div>
      <RecentActivity />
    </div>
  );
}
