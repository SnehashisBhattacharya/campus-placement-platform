/**
 * CS CAMPUS — API Client
 * Centralized fetch helper for all backend API calls.
 * Falls back to mock data if backend is unreachable.
 */

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// Get stored JWT token
function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("cs_campus_token");
}

// Set JWT token
export function setToken(token: string) {
  localStorage.setItem("cs_campus_token", token);
}

// Remove JWT token
export function removeToken() {
  localStorage.removeItem("cs_campus_token");
}

// Core fetch wrapper
async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ success: boolean; data: T; message?: string }> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "API error");
  return json;
}

// ============ AUTH ============

export async function apiRegister(email: string, password: string, displayName: string) {
  const res = await apiFetch<{ user: any; token: string }>("/auth/register", {
    method: "POST",
    body: JSON.stringify({ email, password, displayName }),
  });
  setToken(res.data.token);
  return res.data;
}

export async function apiLogin(email: string, password: string) {
  const res = await apiFetch<{ user: any; token: string }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  setToken(res.data.token);
  return res.data;
}

export async function apiGetMe() {
  const res = await apiFetch<any>("/auth/me");
  return res.data;
}

// ============ USERS ============

export async function apiGetUser(id: string) {
  const res = await apiFetch<any>(`/users/${id}`);
  return res.data;
}

export async function apiUpdateUser(id: string, updates: Record<string, any>) {
  const res = await apiFetch<any>(`/users/${id}`, {
    method: "PATCH",
    body: JSON.stringify(updates),
  });
  return res.data;
}

export async function apiGetUserStats(id: string) {
  const res = await apiFetch<any>(`/users/${id}/stats`);
  return res.data;
}

// ============ QUESTS ============

export async function apiGetQuests() {
  const res = await apiFetch<any[]>("/quests");
  return res.data;
}

export async function apiGetQuest(id: string) {
  const res = await apiFetch<any>(`/quests/${id}`);
  return res.data;
}

export async function apiGetQuestProgress(questId: string) {
  const res = await apiFetch<any>(`/quests/${questId}/progress`);
  return res.data;
}

export async function apiUpdateQuestProgress(questId: string, problemId: string) {
  const res = await apiFetch<any>(`/quests/${questId}/progress`, {
    method: "POST",
    body: JSON.stringify({ problemId }),
  });
  return res.data;
}

// ============ LEADERBOARD ============

export async function apiGetLeaderboard(period = "all_time") {
  const res = await apiFetch<any[]>(`/leaderboard?period=${period}`);
  return res.data;
}

// ============ COURSES ============

export async function apiEnrollCourse(courseId: string) {
  const res = await apiFetch<any>(`/courses/${courseId}/enroll`, { method: "POST" });
  return res.data;
}

export async function apiGetEnrolledCourses() {
  const res = await apiFetch<any[]>("/courses/enrolled");
  return res.data;
}

export async function apiUpdateCourseProgress(courseId: string, completedModules: number, totalModules: number) {
  const res = await apiFetch<any>(`/courses/${courseId}/progress`, {
    method: "PATCH",
    body: JSON.stringify({ completedModules, totalModules }),
  });
  return res.data;
}

// ============ ACHIEVEMENTS ============

export async function apiGetAchievements() {
  const res = await apiFetch<any[]>("/achievements");
  return res.data;
}

// ============ ACTIVITY ============

export async function apiGetActivity(page = 1) {
  const res = await apiFetch<any[]>(`/activity?page=${page}`);
  return res.data;
}

// ============ CHAT ============

export async function apiSendChat(message: string) {
  const res = await apiFetch<{ role: string; content: string }>("/chat", {
    method: "POST",
    body: JSON.stringify({ message }),
  });
  return res.data;
}

// ============ NOTIFICATIONS ============

export async function apiGetNotifications() {
  const res = await apiFetch<any>("/notifications");
  return res;
}

export async function apiMarkNotificationRead(id: string) {
  const res = await apiFetch<any>(`/notifications/${id}/read`, { method: "PATCH" });
  return res.data;
}

export async function apiMarkAllNotificationsRead() {
  const res = await apiFetch<any>("/notifications/mark-all-read", { method: "POST" });
  return res;
}
