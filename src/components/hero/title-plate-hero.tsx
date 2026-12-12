"use client";

import * as React from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Code2, MapPin } from "lucide-react";
import { DarkModeSquareWipeButton } from "@/components/controls/dark-mode-button";
import { LangToggle } from "@/components/controls/lang-toggle";
import { ThemePopover6 } from "@/components/controls/theme-popover-6";
import { RotatingScrollStamp } from "@/components/hero/rotating-scroll-stamp";
import { PROFILE_DATA, type ProfileData } from "@/data/profile";
import { useLanguage } from "@/lib/i18n";
import { MOTION_CONFIG } from "@/lib/motion-config";
import { useOverlay } from "@/lib/overlay-context";

interface TitlePlateHeroProps {
  profile?: ProfileData;
}

export function TitlePlateHero({
  profile = PROFILE_DATA,
}: TitlePlateHeroProps) {
  const { dict, t } = useLanguage();
  const { preloaderDone } = useOverlay();
  const prefersReducedMotion = useReducedMotion();
  const heroRef = React.useRef<HTMLElement | null>(null);
  const roleLabel = t(profile.role);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const enableParallax =
    MOTION_CONFIG.heroWatermarkParallax && !prefersReducedMotion;
  const canDrag = MOTION_CONFIG.heroDraggableStickers && !prefersReducedMotion;
  const shouldAnimateEntrance = !prefersReducedMotion;

  // Acak urutan delay 6 stiker Hero di client saat mount (FULLSTACK DEVELOPER selalu terakhir)
  const [stickerDelays, setStickerDelays] = React.useState<number[]>([
    0.04, 0.12, 0.2, 0.28, 0.36, 0.44,
  ]);

  React.useEffect(() => {
    const slots = [0.04, 0.12, 0.2, 0.28, 0.36, 0.44];
    for (let i = slots.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [slots[i], slots[j]] = [slots[j], slots[i]];
    }
    setStickerDelays(slots);
  }, []);

  const stampProps = (delay: number, rotateDeg: number, finalScale = 1) =>
    shouldAnimateEntrance
      ? {
          initial: {
            opacity: 0,
            scale: 1.2,
            y: -14,
            x: -6,
            rotate: rotateDeg,
          },
          animate: preloaderDone
            ? {
                opacity: 1,
                scale: finalScale,
                y: 0,
                x: 0,
                rotate: rotateDeg,
              }
            : {
                opacity: 0,
                scale: 1.2,
                y: -14,
                x: -6,
                rotate: rotateDeg,
              },
          transition: {
            duration: 0.24,
            delay: preloaderDone ? delay : 0,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        }
      : {
          initial: { opacity: 1, rotate: rotateDeg },
          animate: { opacity: 1, rotate: rotateDeg },
        };

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label={dict.hero.sheetMetaDesktop}
      className="relative flex min-h-[calc(100dvh-48px)] w-full flex-col justify-between overflow-clip bg-background px-5 py-6 md:min-h-[calc(100dvh-54px)] md:px-10 md:py-8 lg:justify-center lg:px-12 lg:py-16"
    >
      {/* Watermark Number 00 (Polos tanpa pattern + vertical parallax) */}
      <motion.div
        aria-hidden="true"
        style={enableParallax ? { y: watermarkY } : undefined}
        className="pointer-events-none absolute right-[-18px] top-[185px] select-none opacity-5 dark:opacity-[0.06] md:right-8 lg:right-[10%] lg:top-[95px] xl:right-[215px]"
      >
        <span className="font-sans text-[220px] font-black leading-[0.85] tracking-[-0.06em] text-foreground md:text-[300px] lg:text-[360px] xl:text-[430px]">
          00
        </span>
      </motion.div>

      {/* ================= MOBILE & TABLET TOP CROP MARKS (< 1024px) ================= */}
      <div className="relative z-10 flex w-full items-start justify-between lg:hidden">
        <div className="flex items-start gap-2 md:gap-3">
          <div className="size-[18px] shrink-0 border-l-2 border-t-2 border-border md:size-[22px]" />
          <span className="pt-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.13em] text-muted-foreground md:pt-1 md:text-[11px] md:tracking-[0.14em]">
            <span className="md:hidden">{dict.hero.sheetMetaMobile}</span>
            <span className="hidden md:inline">
              {dict.hero.sheetMetaDesktop}
            </span>
          </span>
        </div>
        <div className="flex items-start gap-2 md:gap-3">
          <span className="pt-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground md:pt-1 md:text-[11px] md:tracking-[0.14em]">
            {profile.coordinates}
          </span>
          <div className="size-[18px] shrink-0 border-r-2 border-t-2 border-border md:size-[22px]" />
        </div>
      </div>

      {/* ================= DESKTOP 4 CORNER CROP MARKS (>= 1024px) ================= */}
      <div className="pointer-events-none hidden lg:block">
        {/* Top Left */}
        <div className="absolute left-8 top-7 flex items-start gap-3">
          <div className="size-[22px] border-l-2 border-t-2 border-border" />
          <span className="pt-1 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            {dict.hero.sheetMetaDesktop}
          </span>
        </div>

        {/* Top Right */}
        <div className="absolute right-8 top-7 flex items-start gap-4">
          <span className="pt-1 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            {profile.coordinates}
          </span>
          <div className="size-[22px] shrink-0 border-r-2 border-t-2 border-border" />
        </div>

        {/* Bottom Left */}
        <div className="absolute bottom-7 left-8 flex items-end gap-3">
          <div className="size-[22px] border-b-2 border-l-2 border-border" />
          <span className="pb-1 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            {profile.estLabel}
          </span>
        </div>

        {/* Bottom Right */}
        <div className="absolute bottom-7 right-8 flex items-end gap-3">
          <span className="pb-1 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            {profile.sheetsLabel}
          </span>
          <div className="size-[22px] border-b-2 border-r-2 border-border" />
        </div>
      </div>

      {/* ================= DESKTOP FLOATING STICKERS (>= 1024px) ================= */}
      <div className="hidden lg:block">
        {/* Location Sticker (Draggable di Desktop) */}
        <motion.div
          {...stampProps(stickerDelays[0], -3)}
          drag={canDrag}
          dragConstraints={heroRef}
          dragElastic={0.12}
          whileDrag={{ scale: 1.06, zIndex: 35 }}
          className={`absolute left-[7%] top-[148px] z-20 flex select-none items-center gap-1.5 border-2 border-border bg-secondary px-3 py-1.5 text-secondary-foreground shadow-brutal xl:left-[155px] ${
            canDrag ? "cursor-grab active:cursor-grabbing" : ""
          }`}
        >
          <MapPin className="size-[13px]" strokeWidth={2.5} />
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.1em]">
            {profile.locationShort}
          </span>
        </motion.div>

        {/* Lang Switcher ID | EN */}
        <div className="absolute left-1/2 top-[152px] z-20 -translate-x-1/2">
          <motion.div {...stampProps(stickerDelays[1], -2)}>
            <LangToggle size="hero" />
          </motion.div>
        </div>

        {/* Color Themes Palette Button */}
        <motion.div
          {...stampProps(stickerDelays[2], -3)}
          className="absolute right-[18%] top-[154px] z-20 xl:right-[262px]"
        >
          <ThemePopover6 size="hero" />
        </motion.div>

        {/* Dark / Light Square Wipe Toggle */}
        <motion.div
          {...stampProps(stickerDelays[3], 6)}
          className="absolute right-[9%] top-[146px] z-20 xl:right-[185px]"
        >
          <DarkModeSquareWipeButton size="hero" />
        </motion.div>

        {/* Code Badge </> (Draggable di Desktop) */}
        <motion.div
          {...stampProps(stickerDelays[4], 6)}
          aria-hidden="true"
          drag={canDrag}
          dragConstraints={heroRef}
          dragElastic={0.12}
          whileDrag={{ scale: 1.08, zIndex: 35 }}
          className={`absolute bottom-[196px] left-[7%] z-20 flex select-none items-center justify-center border-2 border-border bg-primary px-3 py-2 text-primary-foreground shadow-brutal xl:left-[155px] ${
            canDrag ? "cursor-grab active:cursor-grabbing" : ""
          }`}
        >
          <Code2 className="size-[18px]" strokeWidth={2.75} />
        </motion.div>

        {/* Open to Work Badge (Draggable di Desktop) */}
        {profile.openToWork && (
          <motion.div
            {...stampProps(stickerDelays[5], -2)}
            drag={canDrag}
            dragConstraints={heroRef}
            dragElastic={0.12}
            whileDrag={{ scale: 1.06, zIndex: 35 }}
            className={`absolute bottom-[156px] right-[24%] z-20 flex select-none items-center gap-2 border-2 border-border bg-success px-3 py-1.5 text-success-foreground shadow-brutal xl:right-[385px] ${
              canDrag ? "cursor-grab active:cursor-grabbing" : ""
            }`}
          >
            <span className="block size-[7px] rounded-full bg-success-foreground" />
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.1em]">
              {dict.hero.openToWork}
            </span>
          </motion.div>
        )}

        {/* Circular Explore Scroll Stamp (tanpa animasi stamp) */}
        <div className="absolute bottom-[120px] right-[6%] z-20 xl:right-[118px]">
          <RotatingScrollStamp />
        </div>
      </div>

      {/* ================= CENTER PLATE (ALL BREAKPOINTS) ================= */}
      <div className="relative z-10 my-auto flex w-full flex-col items-center gap-6 py-8 lg:my-0 lg:gap-[22px] lg:py-0">
        {/* Mobile & Tablet Inline Controls Row (< 1024px) */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 lg:hidden">
          <motion.div {...stampProps(stickerDelays[1], -2)}>
            <LangToggle size="mobile" />
          </motion.div>
          <motion.div {...stampProps(stickerDelays[2], 1)}>
            <ThemePopover6 size="mobile" />
          </motion.div>
          <motion.div {...stampProps(stickerDelays[3], 3)}>
            <DarkModeSquareWipeButton size="mobile" />
          </motion.div>
        </div>

        {/* Display Name & Role Plaque (Selalu terakhir di-stamp!) */}
        <div className="flex flex-col items-center gap-3.5 lg:gap-[22px]">
          <h1 className="max-w-[1120px] text-center font-sans text-4xl font-black uppercase leading-[0.98] tracking-[-0.03em] text-foreground sm:text-5xl md:text-6xl lg:text-[58px] lg:leading-none xl:text-[70px]">
            {profile.name}
          </h1>

          <motion.div
            {...stampProps(0.56, -1)}
            className="border-2 border-border bg-primary px-4 py-2 text-primary-foreground shadow-[5px_5px_0px_var(--border)] lg:mt-1 lg:px-7 lg:py-2.5 lg:shadow-brutal-lg"
          >
            <span className="block font-sans text-lg font-black uppercase leading-none tracking-normal sm:text-2xl lg:text-[28px] lg:leading-[1.05] lg:tracking-[-0.01em] xl:text-[32px]">
              {roleLabel}
            </span>
          </motion.div>
        </div>

        {/* Mobile & Tablet Status Stickers Row (< 1024px) */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1 lg:hidden">
          <motion.div
            {...stampProps(stickerDelays[0], -2)}
            className="flex select-none items-center gap-1 border-2 border-border bg-secondary px-2.5 py-1 text-secondary-foreground shadow-brutal-pill"
          >
            <MapPin className="size-3" strokeWidth={2.5} />
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.08em]">
              {profile.locationShort}
            </span>
          </motion.div>

          {profile.openToWork && (
            <motion.div
              {...stampProps(stickerDelays[5], 1)}
              className="flex select-none items-center gap-1.5 border-2 border-border bg-success px-2.5 py-1 text-success-foreground shadow-brutal-pill"
            >
              <span className="block size-1.5 rounded-full bg-success-foreground" />
              <span className="font-sans text-[10px] font-bold uppercase tracking-[0.08em]">
                {dict.hero.openToWork}
              </span>
            </motion.div>
          )}
        </div>
      </div>

      {/* ================= MOBILE & TABLET BOTTOM CROP MARKS (< 1024px) ================= */}
      <div className="relative z-10 flex w-full items-end justify-between lg:hidden">
        <div className="flex items-end gap-2 md:gap-3">
          <div className="size-[18px] shrink-0 border-b-2 border-l-2 border-border md:size-[22px]" />
          <span className="pb-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground md:pb-1 md:text-[11px] md:tracking-[0.14em]">
            <span className="md:hidden">EST. 2026</span>
            <span className="hidden md:inline">{profile.estLabel}</span>
          </span>
        </div>

        {/* Tablet shows bottom-right crop mark since ≡ MENU is at top-right on >= 768px */}
        <div className="hidden items-end gap-3 md:flex">
          <span className="pb-1 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            {profile.sheetsLabel}
          </span>
          <div className="size-[22px] shrink-0 border-b-2 border-r-2 border-border" />
        </div>
      </div>
    </section>
  );
}
