/**
 * CS CAMPUS — Mock Data for Development
 * Realistic demo data matching the dashboard mockup
 */
import type {
  User, Quest, Course, LeaderboardEntry, ActivityItem,
  Achievement, RoadmapPath, Project, Internship, Badge
} from "@/types";

export const mockUser: User = {
  id: "usr_001",
  email: "snehasish@cscampus.com",
  displayName: "Snehasish",
  photoURL: null,
  role: "student",
  totalXP: 1250,
  level: 2,
  streak: 7,
  rank: 1247,
  joinedAt: "2025-09-01T00:00:00Z",
  lastActiveAt: new Date().toISOString(),
  badges: [
    { id: "b1", name: "First Steps", description: "Complete your first quest", icon: "🏆", rarity: "common", earnedAt: "2025-09-02" },
    { id: "b2", name: "Streak Master", description: "7-day streak", icon: "🔥", rarity: "rare", earnedAt: "2025-09-08" },
  ],
  skills: [],
};

export const mockQuests: Quest[] = [
  { id: "q1", title: "Solve 3 DSA Problems", description: "Practice data structures", type: "daily", xpReward: 50, progress: 3, maxProgress: 3, isCompleted: true, expiresAt: "", icon: "💻", category: "coding" },
  { id: "q2", title: "Complete HTML Tutorial", description: "Finish the HTML basics module", type: "daily", xpReward: 75, progress: 0, maxProgress: 1, isCompleted: false, expiresAt: "", icon: "📖", category: "learning" },
  { id: "q3", title: "Build a Mini Project", description: "Create a small project", type: "daily", xpReward: 100, progress: 1, maxProgress: 1, isCompleted: true, expiresAt: "", icon: "🚀", category: "project" },
  { id: "q4", title: "Review 2 Pull Requests", description: "Help peers with code review", type: "daily", xpReward: 40, progress: 1, maxProgress: 2, isCompleted: false, expiresAt: "", icon: "👀", category: "social" },
  { id: "q5", title: "Read Documentation", description: "Read React docs for 15 min", type: "daily", xpReward: 30, progress: 0, maxProgress: 1, isCompleted: false, expiresAt: "", icon: "📚", category: "learning" },
];

export const mockCourses: Course[] = [
  { id: "c1", title: "Data Structures & Algorithms", description: "Master DSA from basics to advanced", category: "DSA", difficulty: "intermediate", estimatedHours: 40, totalModules: 20, completedModules: 13, progress: 65, xpReward: 500, thumbnail: "", tags: ["DSA", "C++", "Python"], instructor: "Prof. Kumar", enrolledCount: 2340, rating: 4.8, isEnrolled: true },
  { id: "c2", title: "Full Stack Development", description: "Build complete web applications", category: "WEB", difficulty: "beginner", estimatedHours: 60, totalModules: 30, completedModules: 12, progress: 40, xpReward: 750, thumbnail: "", tags: ["React", "Node.js", "MongoDB"], instructor: "Sarah Chen", enrolledCount: 1850, rating: 4.9, isEnrolled: true },
  { id: "c3", title: "Machine Learning Basics", description: "Introduction to ML concepts", category: "AI", difficulty: "beginner", estimatedHours: 35, totalModules: 15, completedModules: 3, progress: 20, xpReward: 400, thumbnail: "", tags: ["Python", "TensorFlow", "NumPy"], instructor: "Dr. Patel", enrolledCount: 3100, rating: 4.7, isEnrolled: true },
  { id: "c4", title: "System Design", description: "Design scalable systems", category: "SYSTEM", difficulty: "advanced", estimatedHours: 25, totalModules: 12, completedModules: 0, progress: 0, xpReward: 600, thumbnail: "", tags: ["Architecture", "Scalability"], instructor: "James Liu", enrolledCount: 980, rating: 4.6, isEnrolled: false },
];

export const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, user: { id: "u1", displayName: "CodeMaster99", photoURL: null, level: 12 }, totalXP: 2450, weeklyXP: 450, streak: 21, isCurrentUser: false },
  { rank: 2, user: { id: "u2", displayName: "DevHunter", photoURL: null, level: 10 }, totalXP: 2300, weeklyXP: 380, streak: 14, isCurrentUser: false },
  { rank: 3, user: { id: "u3", displayName: "AlgoExpert", photoURL: null, level: 9 }, totalXP: 2100, weeklyXP: 320, streak: 10, isCurrentUser: false },
  { rank: 4, user: { id: "u4", displayName: "Snehasish", photoURL: null, level: 2 }, totalXP: 1250, weeklyXP: 150, streak: 7, isCurrentUser: true },
  { rank: 5, user: { id: "u5", displayName: "ByteWarrior", photoURL: null, level: 7 }, totalXP: 1100, weeklyXP: 200, streak: 5, isCurrentUser: false },
];

export const mockActivity: ActivityItem[] = [
  { id: "a1", type: "xp_gain", title: "Solved Two Sum problem", description: "LeetCode Easy", xpAmount: 50, icon: "XP", createdAt: new Date(Date.now() - 2 * 3600000).toISOString() },
  { id: "a2", type: "course_complete", title: "Completed Arrays Tutorial", description: "DSA Course", xpAmount: 100, icon: "⭐", createdAt: new Date(Date.now() - 5 * 3600000).toISOString() },
  { id: "a3", type: "streak", title: "Maintained 7 day streak", description: "Keep it up!", xpAmount: 75, icon: "🔥", createdAt: new Date(Date.now() - 24 * 3600000).toISOString() },
  { id: "a4", type: "project", title: "Built Portfolio Project", description: "React + Tailwind", xpAmount: 150, icon: "</>" , createdAt: new Date(Date.now() - 48 * 3600000).toISOString() },
];

export const mockAchievements: Achievement[] = [
  { id: "ach1", title: "First Blood", description: "Complete your first quest", icon: "🎯", category: "learning", xpReward: 50, unlockedAt: "2025-09-02", progress: 1, maxProgress: 1, isUnlocked: true },
  { id: "ach2", title: "Streak Warrior", description: "Maintain a 7-day streak", icon: "🔥", category: "streak", xpReward: 100, unlockedAt: "2025-09-08", progress: 7, maxProgress: 7, isUnlocked: true },
  { id: "ach3", title: "Code Marathon", description: "Solve 50 problems", icon: "💻", category: "mastery", xpReward: 200, unlockedAt: null, progress: 23, maxProgress: 50, isUnlocked: false },
  { id: "ach4", title: "Social Butterfly", description: "Help 10 peers", icon: "🦋", category: "social", xpReward: 150, unlockedAt: null, progress: 4, maxProgress: 10, isUnlocked: false },
];

export const mockRoadmaps: RoadmapPath[] = [
  { id: "r1", title: "Frontend Development", description: "Master modern frontend", category: "Web", totalNodes: 15, completedNodes: 6, progress: 40, estimatedWeeks: 12, nodes: [] },
  { id: "r2", title: "Data Structures & Algorithms", description: "Crack coding interviews", category: "DSA", totalNodes: 20, completedNodes: 8, progress: 40, estimatedWeeks: 16, nodes: [] },
  { id: "r3", title: "Machine Learning", description: "From basics to deployment", category: "AI", totalNodes: 18, completedNodes: 2, progress: 11, estimatedWeeks: 20, nodes: [] },
];

export const mockProjects: Project[] = [
  { id: "p1", title: "Portfolio Website", description: "Build a personal portfolio", difficulty: "beginner", category: "Web", technologies: ["React", "Tailwind", "Vercel"], xpReward: 200, estimatedHours: 8, isCompleted: true, completedAt: "2025-10-01", submissionUrl: "https://github.com/snehasish/portfolio", thumbnail: "" },
  { id: "p2", title: "Todo App with Auth", description: "Full-stack todo with authentication", difficulty: "intermediate", category: "Web", technologies: ["Next.js", "Firebase", "Prisma"], xpReward: 350, estimatedHours: 15, isCompleted: false, completedAt: null, submissionUrl: null, thumbnail: "" },
  { id: "p3", title: "Chat Application", description: "Real-time chat with WebSockets", difficulty: "advanced", category: "Web", technologies: ["React", "Socket.io", "Node.js"], xpReward: 500, estimatedHours: 25, isCompleted: false, completedAt: null, submissionUrl: null, thumbnail: "" },
];

export const mockInternships: Internship[] = [
  { id: "i1", company: "Google", role: "SWE Intern", location: "Bangalore", type: "hybrid", stipend: "₹80,000/mo", duration: "3 months", description: "Work on Google Cloud products", requirements: ["DSA", "System Design", "Python/Java"], applyUrl: "#", logo: "", postedAt: "2025-11-01", deadline: "2025-12-15" },
  { id: "i2", company: "Microsoft", role: "Full Stack Intern", location: "Hyderabad", type: "onsite", stipend: "₹75,000/mo", duration: "6 months", description: "Build Azure developer tools", requirements: ["React", "C#", ".NET"], applyUrl: "#", logo: "", postedAt: "2025-11-05", deadline: "2025-12-20" },
];

export const mockWeeklyStreak = [true, true, true, true, true, true, true];
