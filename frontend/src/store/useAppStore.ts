/**
 * CS CAMPUS — Global Application Store (Zustand)
 * Manages sidebar state, theme, and UI preferences
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AppState {
  // Sidebar
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;

  // Modals
  showLevelUpModal: boolean;
  levelUpData: { level: number; title: string } | null;
  triggerLevelUp: (level: number, title: string) => void;
  dismissLevelUp: () => void;

  // XP Toast
  showXPToast: boolean;
  xpToastAmount: number;
  xpToastSource: string;
  triggerXPToast: (amount: number, source: string) => void;
  dismissXPToast: () => void;

  // Search
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;

  // Notifications
  notificationCount: number;
  setNotificationCount: (count: number) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Sidebar defaults
      sidebarOpen: true,
      sidebarCollapsed: false,
      toggleSidebar: () =>
        set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      setSidebarCollapsed: (collapsed) =>
        set({ sidebarCollapsed: collapsed }),

      // Level up modal
      showLevelUpModal: false,
      levelUpData: null,
      triggerLevelUp: (level, title) =>
        set({ showLevelUpModal: true, levelUpData: { level, title } }),
      dismissLevelUp: () =>
        set({ showLevelUpModal: false, levelUpData: null }),

      // XP toast
      showXPToast: false,
      xpToastAmount: 0,
      xpToastSource: "",
      triggerXPToast: (amount, source) =>
        set({ showXPToast: true, xpToastAmount: amount, xpToastSource: source }),
      dismissXPToast: () =>
        set({ showXPToast: false, xpToastAmount: 0, xpToastSource: "" }),

      // Search
      searchOpen: false,
      setSearchOpen: (open) => set({ searchOpen: open }),

      // Notifications
      notificationCount: 3,
      setNotificationCount: (count) => set({ notificationCount: count }),
    }),
    {
      name: "cs-campus-app-store",
      partialize: (state) => ({
        sidebarCollapsed: state.sidebarCollapsed,
      }),
    }
  )
);
