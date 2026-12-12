"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";

interface DarkModeSquareWipeButtonProps {
  size?: "hero" | "mobile" | "bar";
  className?: string;
}

export function DarkModeSquareWipeButton({
  size = "hero",
  className,
}: DarkModeSquareWipeButtonProps) {
  const { isDark, mounted, toggleDarkMode } = useTheme();
  const { dict } = useLanguage();

  const sizeStyles = {
    hero: "size-12 shadow-brutal",
    mobile: "size-8 shadow-brutal-pill",
    bar: "h-[38px] w-[38px] shadow-brutal-pill",
  }[size];

  const iconSize = size === "hero" ? "size-5" : size === "mobile" ? "size-3.5" : "size-4";

  return (
    <button
      type="button"
      onClick={(event) => toggleDarkMode(event.currentTarget)}
      aria-label={dict.controls.darkToggleAria}
      aria-pressed={mounted ? isDark : undefined}
      title={mounted && isDark ? dict.controls.lightActive : dict.controls.darkActive}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center border-2 border-border bg-card transition-all",
        "hover:bg-muted active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        sizeStyles,
        className
      )}
    >
      {mounted && isDark ? (
        <Sun className={cn(iconSize, "text-secondary")} strokeWidth={2.5} />
      ) : (
        <Moon className={cn(iconSize, "text-foreground")} strokeWidth={2.5} />
      )}
    </button>
  );
}
