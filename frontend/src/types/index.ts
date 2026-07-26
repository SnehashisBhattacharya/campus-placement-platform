/**
 * CS CAMPUS — Global TypeScript Type Definitions
 * All shared types used across the application
 */

// ============ USER TYPES ============

export interface UserSkill {
  id: string;
  name: string;
  level: number;
  xp: number;
}

export interface User {
  id: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  role: "student" | "admin" | "mentor";
  totalXP: number;
  level: number;
  streak: number;
  rank: number;
  joinedAt: string;
  lastActiveAt: string;
  badges: Badge[];
  skills: UserSkill[];
}

export interface UserProfile extends User {
  bio: string;
  github: string;
  linkedin: string;
  portfolio: string;
  completedCourses: number;
  completedProjects: number;
  completedQuests: number;
  achievements: Achievement[];
  activityHistory: ActivityItem[];
}

// ============ XP & GAMIFICATION ============

export interface XPEvent {
  id: string;
  userId: string;
  amount: number;
  source: XPSource;
  description: string;
  createdAt: string;
}

export type XPSource =
  | "quest_completion"
  | "course_progress"
  | "project_completion"
  | "daily_login"
  | "streak_bonus"
  | "achievement_unlock"
  | "challenge_win";

export interface LevelInfo {
  level: number;
  currentXP: number;
  requiredXP: number;
  progress: number;
  title: string;
}

export interface StreakInfo {
  currentStreak: number;
  longestStreak: number;
  lastActivityDate: string;
  weeklyActivity: boolean[];
}

// ============ ACHIEVEMENTS & BADGES ============

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: "learning" | "social" | "streak" | "mastery" | "special";
  xpReward: number;
  unlockedAt: string | null;
  progress: number;
  maxProgress: number;
  isUnlocked: boolean;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: "common" | "rare" | "epic" | "legendary";
  earnedAt: string;
}

// ============ LEADERBOARD ============

export interface LeaderboardEntry {
  rank: number;
  user: {
    id: string;
    displayName: string;
    photoURL: string | null;
    level: number;
  };
  totalXP: number;
  weeklyXP: number;
  streak: number;
  isCurrentUser: boolean;
}

export type LeaderboardPeriod = "all_time" | "weekly" | "monthly" | "friends";

// ============ COURSES ============

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  estimatedHours: number;
  totalModules: number;
  completedModules: number;
  progress: number;
  xpReward: number;
  thumbnail: string;
  tags: string[];
  instructor: string;
  enrolledCount: number;
  rating: number;
  isEnrolled: boolean;
}

export interface CourseModule {
  id: string;
  courseId: string;
  title: string;
  description: string;
  order: number;
  duration: number;
  isCompleted: boolean;
  isLocked: boolean;
  xpReward: number;
  type: "video" | "reading" | "quiz" | "coding";
}

// ============ QUESTS ============

export interface Quest {
  id: string;
  title: string;
  description: string;
  type: "daily" | "weekly" | "special";
  xpReward: number;
  progress: number;
  maxProgress: number;
  isCompleted: boolean;
  expiresAt: string;
  icon: string;
  category: string;
}

// ============ ROADMAP ============

export interface RoadmapPath {
  id: string;
  title: string;
  description: string;
  category: string;
  totalNodes: number;
  completedNodes: number;
  progress: number;
  nodes: RoadmapNode[];
  estimatedWeeks: number;
}

export interface RoadmapNode {
  id: string;
  title: string;
  description: string;
  order: number;
  isCompleted: boolean;
  isLocked: boolean;
  isCurrent: boolean;
  xpReward: number;
  type: "lesson" | "project" | "quiz" | "milestone";
  children: string[];
}

// ============ PROJECTS ============

export interface Project {
  id: string;
  title: string;
  description: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  category: string;
  technologies: string[];
  xpReward: number;
  estimatedHours: number;
  isCompleted: boolean;
  completedAt: string | null;
  submissionUrl: string | null;
  thumbnail: string;
}

// ============ ACTIVITY ============

export interface ActivityItem {
  id: string;
  type: "xp_gain" | "quest_complete" | "course_complete" | "achievement" | "streak" | "project" | "level_up";
  title: string;
  description: string;
  xpAmount: number;
  icon: string;
  createdAt: string;
}

// ============ CHAT / AI MENTOR ============

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

// ============ NAVIGATION ============

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: number;
  isNew?: boolean;
}

// ============ API ============

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ============ INTERNSHIPS ============

export interface Internship {
  id: string;
  company: string;
  role: string;
  location: string;
  type: "remote" | "onsite" | "hybrid";
  stipend: string;
  duration: string;
  description: string;
  requirements: string[];
  applyUrl: string;
  logo: string;
  postedAt: string;
  deadline: string;
}
