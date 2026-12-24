"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { MOTION_CONFIG } from "@/lib/motion-config";

const GLYPHS_UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#+";
const GLYPHS_LOWER = "abcdefghijklmnopqrstuvwxyz0123456789/#+";
const PRESERVE_CHAR = /[\s.,!?;:'"()&\-—•·/]/;

function randomGlyphLike(ch: string): string {
  if (PRESERVE_CHAR.test(ch)) return ch;
  const pool = ch === ch.toUpperCase() ? GLYPHS_UPPER : GLYPHS_LOWER;
  return pool[Math.floor(Math.random() * pool.length)];
}

interface ScrambleTextProps {
  text: string;
  /** Jalankan scramble singkat ketika prop `text` berubah (mis. saat ganti bahasa ID <-> EN) */
  scrambleOnChange?: boolean;
  /** Jalankan scramble saat `triggerKey` bertambah (mis. saat tombol/menu di-hover) */
  triggerKey?: number;
  /** Durasi total animasi dalam ms (default 300ms) */
  durationMs?: number;
  className?: string;
}

/**
 * Efek Split-Flap / Mechanical Text Scramble (seperti papan jadwal stasiun).
 * - Tidak mengacak saat SSR / initial render agar bebas hydration mismatch & layout jump.
 * - Mempertahankan spasi, tanda baca, dan kapitalisasi setiap karakter.
 */
export function ScrambleText({
  text,
  scrambleOnChange = true,
  triggerKey = 0,
  durationMs = 300,
  className,
}: ScrambleTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = React.useState(text);
  const prevTextRef = React.useRef(text);
  const prevTriggerRef = React.useRef(triggerKey);
  const rafRef = React.useRef<number | null>(null);

  const runScramble = React.useCallback(
    (target: string) => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }

      if (!MOTION_CONFIG.splitFlapText || prefersReducedMotion) {
        setDisplay(target);
        return;
      }

      const startTime = performance.now();
      let lastTick = 0;

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);

        if (progress >= 1) {
          setDisplay(target);
          rafRef.current = null;
          return;
        }

        // Throttle pembaruan glyph ke ~32ms agar terasa mekanikal (bukan blur)
        if (now - lastTick >= 32) {
          lastTick = now;
          const lockedCount = Math.floor(progress * target.length);
          let nextStr = "";
          for (let i = 0; i < target.length; i++) {
            if (i < lockedCount) {
              nextStr += target[i];
            } else {
              nextStr += randomGlyphLike(target[i]);
            }
          }
          setDisplay(nextStr);
        }

        rafRef.current = window.requestAnimationFrame(step);
      };

      rafRef.current = window.requestAnimationFrame(step);
    },
    [durationMs, prefersReducedMotion]
  );

  React.useEffect(() => {
    const textChanged = prevTextRef.current !== text;
    const triggerChanged = prevTriggerRef.current !== triggerKey;
    prevTextRef.current = text;
    prevTriggerRef.current = triggerKey;

    if (triggerChanged && triggerKey > 0) {
      runScramble(text);
      return;
    }

    if (textChanged) {
      if (scrambleOnChange) {
        runScramble(text);
      } else {
        setDisplay(text);
      }
    }
  }, [text, triggerKey, scrambleOnChange, runScramble]);

  React.useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return <span className={className}>{display}</span>;
}
