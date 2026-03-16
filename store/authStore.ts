import { create } from 'zustand';
import { setToken, setRefreshToken, clearTokens, getToken } from '@/lib/secure-store';
import type { User } from '@/types';

// ── Types ───────────────────────────────────────────────────────────

interface AuthState {
  /** The currently authenticated user, or `null` when logged out. */
  user: User | null;
  /** Whether a session-restore / hydration check is in progress. */
  isLoading: boolean;
  /** Whether the user is authenticated (derived convenience). */
  isAuthenticated: boolean;
}

interface AuthActions {
  /**
   * Call after a successful login/signup API response.
   * Persists tokens to secure storage and sets the user in state.
   */
  login: (user: User, accessToken: string, refreshToken: string) => Promise<void>;

  /** Clears tokens from secure storage and resets the auth state. */
  logout: () => Promise<void>;

  /** Updates the in-memory user object (e.g. after a profile edit). */
  setUser: (user: User) => void;

  /**
   * Hydrates auth state on app start.
   * Checks whether a token exists in secure storage.
   * Real implementations should validate the token / fetch /me.
   */
  hydrate: () => Promise<void>;
}

type AuthStore = AuthState & AuthActions;

// ── Store ───────────────────────────────────────────────────────────

export const useAuthStore = create<AuthStore>((set) => ({
  // State
  user: null,
  isLoading: true,
  isAuthenticated: false,

  // Actions
  login: async (user, accessToken, refreshToken) => {
    await setToken(accessToken);
    await setRefreshToken(refreshToken);
    set({ user, isAuthenticated: true, isLoading: false });
  },

  logout: async () => {
    await clearTokens();
    set({ user: null, isAuthenticated: false, isLoading: false });
  },

  setUser: (user) => {
    set({ user });
  },

  hydrate: async () => {
    try {
      const token = await getToken();
      if (token) {
        // TODO: validate token against your API (e.g. GET /auth/me)
        // For now we just mark as "has token" — replace with a real check.
        set({ isAuthenticated: true, isLoading: false });
      } else {
        set({ isAuthenticated: false, isLoading: false });
      }
    } catch {
      set({ isAuthenticated: false, isLoading: false });
    }
  },
}));
