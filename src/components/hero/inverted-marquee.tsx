"use client";

import * as React from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { PROFILE_DATA } from "@/data/profile";
import { MOTION_CONFIG } from "@/lib/motion-config";

interface InvertedMarqueeProps {
  items?: string[];
}

function MarqueeSequence({ items }: { items: string[] }) {
  return (
    <div className="flex shrink-0 items-center gap-4 pr-4 md:gap-[22px] md:pr-[22px]">
      {items.map((label, idx) => (
        <div
          key={`${label}-${idx}`}
          className="flex shrink-0 items-center gap-3 md:gap-[18px]"
        >
          <span className="whitespace-nowrap font-mono text-xs font-bold uppercase leading-none tracking-[0.1em] text-white dark:font-black dark:text-black md:text-[13px]">
            {label}
          </span>
          <span
            aria-hidden="true"
            className="font-sans text-xs font-black leading-none text-primary md:text-sm"
          >
            ✦
          </span>
        </div>
      ))}
    </div>
  );
}

export function InvertedMarquee({
  items = PROFILE_DATA.marqueeItems,
}: InvertedMarqueeProps) {
  const prefersReducedMotion = useReducedMotion();
  const isHoveredRef = React.useRef(false);

  const xPercent = useMotionValue(0);
  const x = useTransform(xPercent, (v) => `${v}%`);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 300,
  });

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion || isHoveredRef.current) return;

    const basePctPerSec = 1.15;
    const scrollBoost = MOTION_CONFIG.scrollVelocityMarquee
      ? Math.min(8, Math.abs(smoothVelocity.get()) * 0.004)
      : 0;

    let next = xPercent.get() - ((basePctPerSec + scrollBoost) * delta) / 1000;
    if (next <= -50) {
      next += 50;
    }
    xPercent.set(next);
  });

  return (
    <div
      aria-label="Core capabilities marquee"
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      className="relative flex h-12 w-full shrink-0 items-center overflow-hidden border-y-2 border-t-border border-b-border bg-foreground dark:border-b-black md:h-[54px]"
    >
      {/* 2 half-tracks identik, masing-masing berisi 2x sequence (~2400px+) agar selalu penuh tanpa ruang kosong */}
      <motion.div
        style={{ x }}
        className="flex w-max items-center will-change-transform"
      >
        <div className="flex shrink-0 items-center">
          <MarqueeSequence items={items} />
          <MarqueeSequence items={items} />
        </div>
        <div aria-hidden="true" className="flex shrink-0 items-center">
          <MarqueeSequence items={items} />
          <MarqueeSequence items={items} />
        </div>
      </motion.div>
    </div>
  );
}
