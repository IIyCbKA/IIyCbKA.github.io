import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { PreferencesState } from "./types";
import { getBrowserLanguage, getBrowserTheme } from "./utils";

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      language: getBrowserLanguage(),
      theme: getBrowserTheme(),
      setLanguage: (language) => set({ language }),
      toggleTheme: () =>
        set(({ theme }) => ({ theme: theme === "dark" ? "light" : "dark" })),
    }),
    {
      name: "settings",
    },
  ),
);
