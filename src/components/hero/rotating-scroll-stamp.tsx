"use client";

import * as React from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useVelocity,
} from "framer-motion";
import { useLanguage } from "@/lib/i18n";
import { MOTION_CONFIG } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

interface StampChar {
  char: string;
  deg: number;
}

const STAMP_CHARS: StampChar[] = [
  { char: "•", deg: 0 },
  { char: "S", deg: 30 },
  { char: "C", deg: 45 },
  { char: "R", deg: 60 },
  { char: "O", deg: 75 },
  { char: "L", deg: 90 },
  { char: "L", deg: 105 },
  { char: "D", deg: 135 },
  { char: "O", deg: 150 },
  { char: "W", deg: 165 },
  { char: "N", deg: 180 },
  { char: "•", deg: 210 },
  { char: "E", deg: 240 },
  { char: "X", deg: 255 },
  { char: "P", deg: 270 },
  { char: "L", deg: 285 },
  { char: "O", deg: 300 },
  { char: "R", deg: 315 },
  { char: "E", deg: 330 },
];

interface RotatingScrollStampProps {
  className?: string;
}

export function RotatingScrollStamp({ className }: RotatingScrollStampProps) {
  const { dict } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const isHoveredRef = React.useRef(false);

  const rotate = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 300,
  });

  useAnimationFrame((_, delta) => {
    if (!MOTION_CONFIG.heroRotatingStamp || prefersReducedMotion) return;

    const baseDegPerSec = isHoveredRef.current ? 52 : 20;
    const scrollBoost = Math.min(360, Math.abs(smoothVelocity.get()) * 0.25);
    const next = (rotate.get() + ((baseDegPerSec + scrollBoost) * delta) / 1000) % 360;
    rotate.set(next);
  });

  const handleClick = () => {
    const aboutEl = document.getElementById("about");
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: "smooth" });
      return;
    }
    window.scrollBy({ top: window.innerHeight * 0.85, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      aria-label={dict.hero.scrollStampAria}
      className={cn(
        "group relative block size-[132px] cursor-pointer rounded-full border-2 border-border bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
        className
      )}
    >
      <motion.span
        aria-hidden="true"
        style={{ rotate }}
        className="block size-full will-change-transform"
      >
        {STAMP_CHARS.map((slot, index) => (
          <span
            key={`${slot.char}-${index}`}
            style={{ transform: `rotate(${slot.deg}deg)` }}
            className="absolute inset-0 flex items-start justify-center pt-[9px]"
          >
            <span className="font-sans text-[11px] font-bold leading-none text-foreground">
              {slot.char}
            </span>
          </span>
        ))}
      </motion.span>
    </button>
  );
}
