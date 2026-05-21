import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '@constants/storage';

interface AuthState {
  token: string | null;
  userId: string | null;
  isAuthenticated: boolean;

  setAuth: (token: string, userId: string) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      userId: null,
      isAuthenticated: false,

      setAuth: (token, userId) => {
        localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
        set({ token, userId, isAuthenticated: true });
      },

      clearAuth: () => {
        localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
        set({ token: null, userId: null, isAuthenticated: false });
      },
    }),
    {
      name: STORAGE_KEYS.USER,
      partialize: (s) => ({ token: s.token, userId: s.userId, isAuthenticated: s.isAuthenticated }),
    },
  ),
);
