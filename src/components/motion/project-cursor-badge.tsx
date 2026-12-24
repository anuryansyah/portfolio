"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { MOTION_CONFIG } from "@/lib/motion-config";

interface ProjectCursorBadgeProps {
  visible: boolean;
  label: string;
  x: MotionValue<number>;
  y: MotionValue<number>;
}

/**
 * Custom Neobrutalist Cursor Sticker (`LIHAT DETAIL ↗` / `VIEW CASE ↗`)
 * yang mengikuti pointer secara mulus saat hover preview visual proyek (desktop only).
 */
export function ProjectCursorBadge({
  visible,
  label,
  x,
  y,
}: ProjectCursorBadgeProps) {
  const prefersReducedMotion = useReducedMotion();
  const smoothX = useSpring(x, { stiffness: 540, damping: 36, mass: 0.35 });
  const smoothY = useSpring(y, { stiffness: 540, damping: 36, mass: 0.35 });

  if (!MOTION_CONFIG.projectCursorBadge || prefersReducedMotion) {
    return null;
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          style={{ x: smoothX, y: smoothY }}
          initial={{ opacity: 0, scale: 0.78, rotate: -6 }}
          animate={{
            opacity: 1,
            scale: 1,
            rotate: -3,
            transition: { duration: 0.16, ease: [0.22, 1, 0.36, 1] },
          }}
          exit={{
            opacity: 0,
            scale: 0.78,
            transition: { duration: 0.12 },
          }}
          className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:block"
        >
          <div className="inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap border-2 border-border bg-secondary px-3 py-1.5 font-mono text-[11px] font-black uppercase tracking-[0.1em] text-secondary-foreground shadow-brutal">
            <span>{label}</span>
            <ArrowUpRight className="size-3.5 shrink-0" strokeWidth={3} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
