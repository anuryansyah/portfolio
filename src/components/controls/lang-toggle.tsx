"use client";

import * as React from "react";
import { useLanguage, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface LangToggleProps {
  size?: "hero" | "mobile" | "bar";
  className?: string;
}

const LOCALES: Locale[] = ["id", "en"];

export function LangToggle({ size = "hero", className }: LangToggleProps) {
  const { locale, setLocale, dict } = useLanguage();

  const sizeStyles = {
    hero: "shadow-brutal text-[11px]",
    mobile: "h-8 shadow-brutal-pill text-[10px]",
    bar: "h-[38px] shadow-brutal-pill text-xs",
  }[size];

  const itemPadding = {
    hero: "px-[9px] py-1",
    mobile: "flex h-full items-center px-2",
    bar: "flex h-full items-center px-2.5",
  }[size];

  return (
    <div
      role="group"
      aria-label={dict.controls.langAria}
      className={cn(
        "inline-flex select-none items-center border-2 border-border transition-transform",
        sizeStyles,
        className
      )}
    >
      {LOCALES.map((item, idx) => {
        const isActive = locale === item;
        return (
          <button
            key={item}
            type="button"
            onClick={() => setLocale(item)}
            aria-pressed={isActive}
            className={cn(
              "uppercase leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring",
              itemPadding,
              idx === 0 && "border-r-2 border-border",
              isActive
                ? "bg-primary font-black text-primary-foreground"
                : "bg-card font-bold text-card-foreground hover:bg-muted"
            )}
          >
            {item.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
