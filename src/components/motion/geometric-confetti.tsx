"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MOTION_CONFIG } from "@/lib/motion-config";

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  rotate: number;
  size: number;
  color: string;
  shape: "square" | "diamond";
}

const COLORS = [
  "var(--primary)",
  "var(--secondary)",
  "var(--success)",
  "var(--info)",
  "var(--foreground)",
];

const PIECES: ConfettiPiece[] = Array.from({ length: 18 }).map((_, idx) => {
  const angle = (idx / 18) * Math.PI * 2 + (idx % 3) * 0.14;
  const dist = 56 + (idx % 4) * 24;
  return {
    id: idx,
    x: Math.round(Math.cos(angle) * dist),
    y: Math.round(Math.sin(angle) * dist) - 24,
    rotate: (idx % 2 === 0 ? 1 : -1) * (90 + (idx % 4) * 45),
    size: idx % 3 === 0 ? 10 : 7,
    color: COLORS[idx % COLORS.length],
    shape: idx % 2 === 0 ? "square" : "diamond",
  };
});

interface GeometricConfettiProps {
  burstKey: number;
}

/**
 * Letupan partikel kotak & wajik tajam bergaya Neobrutalist saat copy email.
 * Mengikuti token tema aktif (`--primary`, `--secondary`, dst.).
 */
export function GeometricConfetti({ burstKey }: GeometricConfettiProps) {
  const prefersReducedMotion = useReducedMotion();

  if (
    burstKey === 0 ||
    !MOTION_CONFIG.emailCopyConfetti ||
    prefersReducedMotion
  ) {
    return null;
  }

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
    >
      <span key={burstKey} className="relative block">
        {PIECES.map((piece) => (
          <motion.span
            key={piece.id}
            initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 }}
            animate={{
              x: piece.x,
              y: piece.y,
              scale: [0, 1.15, 0.9, 0],
              rotate: piece.rotate,
              opacity: [1, 1, 0.9, 0],
            }}
            transition={{
              duration: 0.68,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              width: piece.size,
              height: piece.size,
              backgroundColor: piece.color,
            }}
            className={`absolute block border border-border ${
              piece.shape === "diamond" ? "rotate-45" : ""
            }`}
          />
        ))}
      </span>
    </span>
  );
}
