"use client";

import * as React from "react";
import { toast } from "@/components/ui/sonner";
import { useLanguage } from "@/lib/i18n";
import {
  DEFAULT_THEME,
  THEME_PRESETS,
  type ThemePresetId,
} from "@/lib/themes";
import { runSquareThemeWipe } from "@/lib/theme-transition";

const THEME_STORAGE_KEY = "portfolio-theme";
const MODE_STORAGE_KEY = "portfolio-mode";

const VALID_THEMES = new Set<string>(THEME_PRESETS.map((t) => t.id));

interface ThemeContextValue {
  theme: ThemePresetId;
  isDark: boolean;
  mounted: boolean;
  setTheme: (next: ThemePresetId, triggerEl?: HTMLElement | null) => void;
  cycleTheme: (triggerEl?: HTMLElement | null) => void;
  toggleDarkMode: (triggerEl?: HTMLElement | null) => void;
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { dict } = useLanguage();
  const [theme, setThemeState] = React.useState<ThemePresetId>(DEFAULT_THEME);
  const [isDark, setIsDark] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    const root = document.documentElement;
    const attrTheme = root.getAttribute("data-theme");
    if (attrTheme && VALID_THEMES.has(attrTheme)) {
      setThemeState(attrTheme as ThemePresetId);
    }
    setIsDark(root.classList.contains("dark"));
    setMounted(true);
  }, []);

  const setTheme = React.useCallback(
    (next: ThemePresetId, triggerEl?: HTMLElement | null) => {
      if (next === theme) return;
      runSquareThemeWipe(() => {
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch {
          // ignore storage errors
        }
        setThemeState(next);
      }, triggerEl);

      const meta = THEME_PRESETS.find((item) => item.id === next);
      toast.success(`${dict.controls.themeChanged}: ${meta?.label ?? next}`, {
        duration: 1400,
      });
    },
    [theme, dict.controls.themeChanged]
  );

  const cycleTheme = React.useCallback(
    (triggerEl?: HTMLElement | null) => {
      const idx = THEME_PRESETS.findIndex((item) => item.id === theme);
      const nextPreset = THEME_PRESETS[(idx + 1) % THEME_PRESETS.length];
      setTheme(nextPreset.id, triggerEl);
    },
    [theme, setTheme]
  );

  const toggleDarkMode = React.useCallback(
    (triggerEl?: HTMLElement | null) => {
      const nextDark = !isDark;
      runSquareThemeWipe(() => {
        document.documentElement.classList.toggle("dark", nextDark);
        try {
          localStorage.setItem(MODE_STORAGE_KEY, nextDark ? "dark" : "light");
        } catch {
          // ignore storage errors
        }
        setIsDark(nextDark);
      }, triggerEl);
    },
    [isDark]
  );

  const value = React.useMemo<ThemeContextValue>(
    () => ({
      theme,
      isDark,
      mounted,
      setTheme,
      cycleTheme,
      toggleDarkMode,
    }),
    [theme, isDark, mounted, setTheme, cycleTheme, toggleDarkMode]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = React.useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}
