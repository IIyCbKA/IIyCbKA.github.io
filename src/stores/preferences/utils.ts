import type { Language, Theme } from "./types";

export function getBrowserLanguage(): Language {
  if (typeof window === "undefined") return "en";

  const lang = navigator.language.toLowerCase();

  if (lang.startsWith("en")) return "en";
  if (lang.startsWith("ru")) return "ru";

  return "en";
}

export function getBrowserTheme(): Theme {
  if (typeof window === "undefined") return "dark";

  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}
