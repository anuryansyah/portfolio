"use client";

import * as React from "react";
import { Check, Palette } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useLanguage } from "@/lib/i18n";
import { useTheme } from "@/lib/theme-context";
import { THEME_PRESETS } from "@/lib/themes";
import { cn } from "@/lib/utils";

interface ThemePopover6Props {
  size?: "hero" | "mobile" | "bar";
  align?: "start" | "center" | "end";
  className?: string;
}

export function ThemePopover6({
  size = "hero",
  align = "end",
  className,
}: ThemePopover6Props) {
  const { theme, setTheme } = useTheme();
  const { dict } = useLanguage();
  const [open, setOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);

  const triggerStyles = {
    hero: "px-[11px] py-[9px] gap-[7px] shadow-brutal",
    mobile: "h-8 px-2.5 gap-1.5 shadow-brutal-pill",
    bar: "h-[38px] px-3 gap-2 shadow-brutal-pill",
  }[size];

  const iconSize = size === "mobile" ? "size-3.5" : "size-4";
  const swatchSize = size === "mobile" ? "size-3" : "size-[13px]";

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          ref={triggerRef}
          type="button"
          aria-label={dict.controls.themeAria}
          className={cn(
            "inline-flex cursor-pointer items-center justify-center border-2 border-border bg-card text-card-foreground transition-all",
            "hover:bg-muted active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            triggerStyles,
            className
          )}
        >
          <Palette className={iconSize} strokeWidth={2.5} />
          <span
            aria-hidden="true"
            className={cn("block border-2 border-border bg-primary", swatchSize)}
          />
        </button>
      </PopoverTrigger>
      <PopoverContent align={align} className="w-60 space-y-2.5 p-3">
        <div className="flex items-center justify-between border-b-2 border-border pb-2">
          <span className="font-mono text-[11px] font-black uppercase tracking-[0.12em] text-muted-foreground">
            {dict.controls.themesTitle}
          </span>
          <span className="border-2 border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] font-bold">
            [T]
          </span>
        </div>

        <div className="grid grid-cols-1 gap-1.5">
          {THEME_PRESETS.map((preset) => {
            const isActive = theme === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setTheme(preset.id, triggerRef.current);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between border-2 border-border px-2.5 py-2 text-left text-xs font-bold transition-all",
                  isActive
                    ? "bg-secondary text-secondary-foreground shadow-brutal-sm"
                    : "bg-card text-card-foreground hover:bg-muted"
                )}
              >
                <span className="flex items-center gap-2">
                  <span className="flex items-center gap-1">
                    <span
                      className="size-3.5 border-2 border-border"
                      style={{ backgroundColor: preset.primary }}
                    />
                    <span
                      className="size-3.5 border-2 border-border"
                      style={{ backgroundColor: preset.secondary }}
                    />
                  </span>
                  <span>{preset.label}</span>
                </span>
                {isActive && <Check className="size-3.5" strokeWidth={3} />}
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
