import { create } from 'zustand';

export type UserRole = 'customer' | 'driver' | null;

interface AppState {
  /** Currently selected user role */
  role: UserRole;
  /** Whether the user has completed onboarding */
  hasOnboarded: boolean;
}

interface AppActions {
  setRole: (role: UserRole) => void;
  clearRole: () => void;
  setOnboarded: (value: boolean) => void;
}

type AppStore = AppState & AppActions;

export const useAppStore = create<AppStore>((set) => ({
  role: null,
  hasOnboarded: false,

  setRole: (role) => set({ role, hasOnboarded: true }),
  clearRole: () => set({ role: null, hasOnboarded: false }),
  setOnboarded: (value) => set({ hasOnboarded: value }),
}));
