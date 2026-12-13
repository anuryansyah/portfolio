"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Terminal } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";
import { MOTION_CONFIG, type PreloaderMode } from "@/lib/motion-config";
import { useOverlay } from "@/lib/overlay-context";

const STATUS_LINES = [
  "LOADING MODULES: [TOKENS, FONTS]…",
  "LOADING MODULES: [HERO, MARQUEE]…",
  "LOADING MODULES: [HERO, WORKS, TOOLKIT]…",
  "LOADING MODULES: [HERO, WORKS, TOOLKIT, MOTION]…",
  `SYSTEM READY: [${PROFILE_DATA.sheetsLabel} ONLINE]`,
];

interface PreloaderScreenProps {
  mode?: PreloaderMode;
  enabled?: boolean;
}

export function PreloaderScreen({
  mode = MOTION_CONFIG.preloaderMode,
  enabled = MOTION_CONFIG.preloaderEnabled,
}: PreloaderScreenProps) {
  const pathname = usePathname();
  const { markPreloaderDone } = useOverlay();
  const [shouldPlayOnInitialLoad] = React.useState(
    () => enabled && pathname === "/"
  );
  const [visible, setVisible] = React.useState(shouldPlayOnInitialLoad);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    if (!shouldPlayOnInitialLoad || typeof window === "undefined") {
      setVisible(false);
      markPreloaderDone();
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setVisible(false);
      markPreloaderDone();
      return;
    }

    const steps = [6, 13, 20, 28, 35, 43, 51, 59, 67, 74, 81, 88, 94, 98, 100];
    const timers: number[] = [];

    steps.forEach((value, idx) => {
      const id = window.setTimeout(() => {
        setProgress(value);
      }, 180 * (idx + 1));
      timers.push(id);
    });

    const exitTimer = window.setTimeout(() => {
      setVisible(false);
    }, 3000);
    timers.push(exitTimer);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [shouldPlayOnInitialLoad, markPreloaderDone]);

  const filledSegments = Math.min(10, Math.round(progress / 10));
  const paddedProgress = String(progress).padStart(3, "0");
  const statusIndex = Math.min(
    STATUS_LINES.length - 1,
    Math.floor((progress / 100) * (STATUS_LINES.length - 1))
  );

  const innerContent = (
    <>
      {/* Top Bar */}
      <div className="relative z-10 flex h-16 w-full shrink-0 items-start justify-between px-5 pt-6 md:h-20 md:px-8 md:pt-7">
        <div className="flex items-start gap-2 md:gap-3">
          <div className="size-[18px] shrink-0 border-l-2 border-t-2 border-white md:size-[22px]" />
          <span className="pt-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.13em] text-neutral-300 md:pt-1 md:text-[11px] md:tracking-[0.14em]">
            <span className="md:hidden">BOOT // INIT</span>
            <span className="hidden md:inline">BOOT // INITIALIZING</span>
          </span>
        </div>
        <div className="flex items-start gap-2 md:gap-3">
          <span className="pt-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.13em] text-neutral-300 md:pt-1 md:text-[11px] md:tracking-[0.14em]">
            <span className="md:hidden">PUNCH UI</span>
            <span className="hidden md:inline">PUNCH UI SYSTEM</span>
          </span>
          <div className="size-[18px] shrink-0 border-r-2 border-t-2 border-white md:size-[22px]" />
        </div>
      </div>

      {/* Center Stage */}
      <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center gap-6 px-7 md:gap-7 md:px-16">
        <div className="flex items-baseline gap-1 md:gap-1.5">
          <span className="font-sans text-[92px] font-black leading-[0.9] tracking-[-0.05em] text-white tabular-nums md:text-[148px]">
            {paddedProgress}
          </span>
          <span className="font-sans text-[42px] font-black leading-none text-primary md:text-[64px]">
            %
          </span>
        </div>

        {/* 10-Block Segmented Progress Bar */}
        <div
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Loading portfolio"
          className="grid h-8 w-full max-w-[540px] grid-cols-10 gap-1 border-2 border-white bg-black p-1 shadow-[5px_5px_0px_var(--secondary)] md:h-10 md:gap-[5px] md:p-[5px] md:shadow-[6px_6px_0px_var(--secondary)]"
        >
          {Array.from({ length: 10 }).map((_, idx) => {
            const isFilled = idx < filledSegments;
            return (
              <div
                key={idx}
                className={
                  isFilled
                    ? "size-full bg-primary"
                    : "size-full border border-neutral-600 bg-dark-surface"
                }
              />
            );
          })}
        </div>

        {/* Terminal Status */}
        <div className="flex items-center gap-2 pt-1">
          <Terminal className="size-3.5 shrink-0 text-secondary" strokeWidth={2.5} />
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-neutral-300 md:text-xs">
            {STATUS_LINES[statusIndex]}
          </span>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 flex h-16 w-full shrink-0 items-end justify-between px-5 pb-6 md:h-20 md:px-8 md:pb-7">
        <div className="flex items-end gap-2 md:gap-3">
          <div className="size-[18px] shrink-0 border-b-2 border-l-2 border-white md:size-[22px]" />
          <span className="pb-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-neutral-300 md:pb-1 md:text-[11px] md:tracking-[0.14em]">
            <span className="md:hidden">
              {PROFILE_DATA.estLabel.split("—")[0]?.trim() || PROFILE_DATA.estLabel}
            </span>
            <span className="hidden md:inline">{PROFILE_DATA.estLabel}</span>
          </span>
        </div>
        <div className="flex items-end gap-2 md:gap-3">
          <span className="pb-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-secondary md:pb-1 md:text-[11px] md:tracking-[0.14em]">
            {`${PROFILE_DATA.sheetsLabel} READY`}
          </span>
          <div className="size-[18px] shrink-0 border-b-2 border-r-2 border-white md:size-[22px]" />
        </div>
      </div>
    </>
  );

  return (
    <AnimatePresence onExitComplete={markPreloaderDone}>
      {visible &&
        (mode === "shutter" ? (
          <motion.div
            key="preloader-shutter"
            initial={{ opacity: 1 }}
            exit={{ opacity: 1, transition: { duration: 0.44 } }}
            className="pointer-events-auto fixed inset-0 z-[100] overflow-hidden"
          >
            {/* Top Shutter Half */}
            <motion.div
              initial={{ y: "0%" }}
              exit={{
                y: "-100%",
                transition: { duration: 0.42, ease: [0.76, 0, 0.24, 1] },
              }}
              className="absolute inset-x-0 top-0 h-1/2 overflow-hidden border-b-2 border-primary bg-dark-surface"
            >
              <div className="flex h-[100dvh] w-full flex-col justify-between text-white">
                {innerContent}
              </div>
            </motion.div>

            {/* Bottom Shutter Half */}
            <motion.div
              initial={{ y: "0%" }}
              exit={{
                y: "100%",
                transition: { duration: 0.42, ease: [0.76, 0, 0.24, 1] },
              }}
              className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden border-t-2 border-primary bg-dark-surface"
            >
              <div className="-mt-[50dvh] flex h-[100dvh] w-full flex-col justify-between text-white">
                {innerContent}
              </div>
            </motion.div>
          </motion.div>
        ) : mode === "square" ? (
          <motion.div
            key="preloader-square"
            initial={{
              clipPath:
                "polygon(evenodd, 0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%)",
            }}
            exit={{
              clipPath:
                "polygon(evenodd, 0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, 0% 0%, 0% 100%, 100% 100%, 100% 0%, 0% 0%)",
              transition: { duration: 0.52, ease: [0.76, 0, 0.24, 1] },
            }}
            className="fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col justify-between overflow-clip bg-dark-surface text-white"
          >
            {innerContent}
          </motion.div>
        ) : (
          <motion.div
            key="preloader-lift"
            initial={{ y: "0%" }}
            exit={{
              y: "-100%",
              transition: { duration: 0.42, ease: [0.76, 0, 0.24, 1] },
            }}
            className="fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col justify-between overflow-clip border-b-4 border-primary bg-dark-surface text-white"
          >
            {innerContent}
          </motion.div>
        ))}
    </AnimatePresence>
  );
}
