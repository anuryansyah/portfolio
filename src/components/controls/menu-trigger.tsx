"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { MOTION_CONFIG, type MenuTriggerVariant } from "@/lib/motion-config";
import { useOverlay } from "@/lib/overlay-context";
import { cn } from "@/lib/utils";

const SHEET_PULL_TRANSITION = {
  duration: 0.44,
  ease: [0.76, 0, 0.24, 1] as const,
};

interface HybridMenuTriggerProps {
  variant?: MenuTriggerVariant;
  onOpen?: () => void;
  className?: string;
}

/**
 * Menu Trigger (`≡ MENU`) dengan 3 varian tersimpan:
 * - `tab` (Default — 02 // Sheet Index Tab): menempel di tepi kanan layar
 *   Desktop/Tablet (>= 768px): right-0 top-[86px]
 *   Mobile (< 768px): right-0 bottom-6 (thumb zone)
 * - `stamp` (04 // Circular Stamp)
 * - `stack` (05 // Stacked Sticker Plate)
 */
export function HybridMenuTrigger({
  variant = MOTION_CONFIG.menuTriggerVariant,
  onOpen,
  className,
}: HybridMenuTriggerProps) {
  const { dict } = useLanguage();
  const { menuOpen, openMenu } = useOverlay();

  const handleClick = () => {
    if (onOpen) {
      onOpen();
      return;
    }
    openMenu();
  };

  if (variant === "stamp") {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={dict.controls.menuAria}
        className={cn(
          "fixed bottom-6 right-5 z-40 flex size-14 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full border-2 border-border bg-secondary text-secondary-foreground shadow-brutal transition-all md:bottom-auto md:right-8 md:top-[82px]",
          "hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          className
        )}
      >
        <Menu className="size-4" strokeWidth={2.5} />
        <span className="font-sans text-[9px] font-black uppercase leading-none tracking-[0.08em]">
          {dict.hero.menuLabel}
        </span>
      </button>
    );
  }

  if (variant === "stack") {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={dict.controls.menuAria}
        className={cn(
          "group fixed bottom-6 right-5 z-40 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:bottom-auto md:right-8 md:top-[84px]",
          className
        )}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 translate-x-1.5 translate-y-1.5 -rotate-2 border-2 border-border bg-primary transition-transform group-hover:translate-x-2 group-hover:translate-y-2 group-active:translate-x-0 group-active:translate-y-0"
        />
        <span className="relative flex h-10 items-center gap-2 border-2 border-border bg-secondary px-4 text-secondary-foreground transition-transform group-active:translate-x-1 group-active:translate-y-1">
          <Menu className="size-4" strokeWidth={2.5} />
          <span className="font-sans text-xs font-black uppercase leading-none tracking-[0.08em]">
            {dict.hero.menuLabel}
          </span>
        </span>
      </button>
    );
  }

  // Default: `tab` — 02 // Sheet Index Tab (Wonder 1:1)
  // Tersambung fisik dengan tarikan SHEET 99: ikut bergerak ke kiri saat buka & kembali ke kanan saat tutup
  return (
    <motion.button
      type="button"
      onClick={handleClick}
      aria-label={dict.controls.menuAria}
      aria-expanded={menuOpen}
      animate={{ x: menuOpen ? "-100vw" : "0vw" }}
      transition={SHEET_PULL_TRANSITION}
      className={cn(
        "fixed bottom-6 right-[-4px] z-[55] flex h-[42px] cursor-pointer items-center gap-2 border-y-2 border-l-2 border-r-0 border-border bg-secondary pl-3.5 pr-5 text-secondary-foreground shadow-[-3px_3px_0px_var(--border),4px_3px_0px_var(--border)] transition-[padding] duration-150 md:bottom-auto md:top-[86px] md:h-10",
        "hover:pr-7 active:translate-y-[2px] active:shadow-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        menuOpen && "pointer-events-none",
        className
      )}
    >
      <Menu className="size-4 md:size-[15px]" strokeWidth={2.5} />
      <span className="font-sans text-xs font-black uppercase leading-none tracking-[0.08em]">
        {dict.hero.menuLabel}
      </span>
    </motion.button>
  );
}
