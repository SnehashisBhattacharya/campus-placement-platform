/**
 * CS CAMPUS — Auth Store (Zustand)
 * Manages authentication state, user data, login/logout
 */
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { apiLogin, apiRegister, apiGetMe, removeToken, setToken } from "@/lib/api";

interface AuthUser {
  _id: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  role: string;
  totalXP: number;
  level: number;
  streak: number;
  rank: number;
  badges: any[];
  skills: any[];
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  error: string | null;

  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, displayName: string) => Promise<void>;
  logout: () => void;
  fetchUser: () => Promise<void>;
  setUser: (user: AuthUser) => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoggedIn: false,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const { user, token } = await apiLogin(email, password);
          set({ user, token, isLoggedIn: true, isLoading: false });
        } catch (err: any) {
          set({ error: err.message, isLoading: false });
          throw err;
        }
      },

      register: async (email, password, displayName) => {
        set({ isLoading: true, error: null });
        try {
          const { user, token } = await apiRegister(email, password, displayName);
          set({ user, token, isLoggedIn: true, isLoading: false });
        } catch (err: any) {
          set({ error: err.message, isLoading: false });
          throw err;
        }
      },

      logout: () => {
        removeToken();
        set({ user: null, token: null, isLoggedIn: false, error: null });
      },

      fetchUser: async () => {
        try {
          const user = await apiGetMe();
          set({ user, isLoggedIn: true });
        } catch {
          // Token invalid or backend down — keep going with mock data
          set({ user: null, isLoggedIn: false });
        }
      },

      setUser: (user) => set({ user }),
      clearError: () => set({ error: null }),
    }),
    {
      name: "cs-campus-auth",
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        isLoggedIn: state.isLoggedIn,
      }),
    }
  )
);
