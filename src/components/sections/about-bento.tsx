"use client";

import * as React from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Download, MapPin } from "lucide-react";
import {
  BlockWipeHeading,
  MechanicalStamp,
  PillStamp,
} from "@/components/motion/mechanical-reveal";
import { CraftCodeCard } from "@/components/sections/craft-code-card";
import { PROFILE_DATA, type ProfileData } from "@/data/profile";
import { useLanguage } from "@/lib/i18n";
import { MOTION_CONFIG } from "@/lib/motion-config";

interface AboutBentoProps {
  profile?: ProfileData;
}

export function AboutBento({ profile = PROFILE_DATA }: AboutBentoProps) {
  const { dict, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const odometerRef = React.useRef<HTMLSpanElement | null>(null);
  const isOdometerInView = useInView(odometerRef, {
    once: true,
    amount: "some",
    margin: "0px 0px -16% 0px",
  });

  const targetMatch = profile.experienceYears.match(/^(\d+)(.*)$/);
  const targetNum = targetMatch ? Number(targetMatch[1]) : 3;
  const targetSuffix = targetMatch ? targetMatch[2] : "+";
  const [displayNum, setDisplayNum] = React.useState(targetNum);

  React.useEffect(() => {
    if (
      !isOdometerInView ||
      !MOTION_CONFIG.odometerCounters ||
      prefersReducedMotion ||
      targetNum <= 0
    ) {
      return;
    }

    setDisplayNum(0);
    let current = 0;
    const stepMs = Math.max(85, Math.floor(420 / targetNum));
    const timer = window.setInterval(() => {
      current += 1;
      setDisplayNum(current);
      if (current >= targetNum) {
        window.clearInterval(timer);
      }
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [isOdometerInView, prefersReducedMotion, targetNum]);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative flex w-full flex-col gap-5 overflow-clip border-b-2 border-border bg-secondary px-5 py-12 md:px-10 md:py-16 lg:gap-9 lg:px-16 lg:py-24"
    >
      {/* Eyebrow Row */}
      <div className="flex w-full items-center justify-between gap-4">
        <PillStamp
          rotate={-1}
          className="border-2 border-black bg-primary px-2.5 py-1 text-primary-foreground shadow-[3px_3px_0px_#000000] lg:px-3 lg:py-[5px]"
        >
          <span className="block font-mono text-[11px] font-black uppercase leading-none tracking-[0.14em] lg:text-xs">
            {dict.about.pill}
          </span>
        </PillStamp>
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-secondary-foreground/75 lg:text-xs lg:tracking-[0.12em]">
          <span className="sm:hidden">{dict.about.metaMobile}</span>
          <span className="hidden sm:inline">{dict.about.meta}</span>
        </span>
      </div>

      {/* 12-Column Asymmetric Bento Grid */}
      <div className="grid w-full grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Left: Statement Card (7 cols on desktop) */}
        <MechanicalStamp className="flex flex-col justify-between gap-5 border-2 border-black bg-background p-5 shadow-[6px_6px_0px_#000000] md:p-7 lg:col-span-7 lg:gap-7 lg:p-9 lg:shadow-[8px_8px_0px_#000000]">
          <div className="flex flex-col gap-4">
            <BlockWipeHeading>
              <h2
                id="about-heading"
                className="font-sans text-[28px] font-black leading-[1.08] tracking-[-0.03em] text-foreground md:text-4xl lg:text-[44px] lg:leading-[1.06]"
              >
                {t(profile.aboutHeadline)}
              </h2>
            </BlockWipeHeading>
            <p className="font-sans text-sm font-medium leading-[1.6] text-muted-foreground md:text-base lg:text-[17px]">
              {t(profile.aboutBio)}
            </p>
          </div>

          <div className="flex items-center gap-3.5 pt-1">
            <a
              href={profile.cvPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 border-2 border-border bg-primary px-4 py-2.5 font-sans text-xs font-black uppercase tracking-[0.08em] text-primary-foreground shadow-brutal transition-all hover:brightness-95 active:translate-x-[4px] active:translate-y-[4px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:px-[22px] lg:py-[13px] lg:text-[13px]"
            >
              <Download className="size-3.5 lg:size-4" strokeWidth={2.75} />
              <span>{dict.about.ctaCv}</span>
            </a>
          </div>
        </MechanicalStamp>

        {/* Right: 2 Stat Tiles + CRAFT.TS Card (5 cols on desktop) */}
        <div className="flex flex-col gap-5 lg:col-span-5 lg:gap-6">
          {/* Top Stats Row (always 2 cols side-by-side, including mobile!) */}
          <div className="grid grid-cols-2 gap-4 lg:gap-6">
            {/* Years Tile with Mechanical Odometer */}
            <MechanicalStamp
              delay={0.07}
              className="flex flex-col justify-between gap-2 border-2 border-black bg-primary p-4 text-primary-foreground shadow-[5px_5px_0px_#000000] lg:gap-3 lg:p-6 lg:shadow-[6px_6px_0px_#000000]"
            >
              <span className="font-mono text-[10px] font-black uppercase tracking-[0.12em] lg:text-[11px]">
                {dict.about.expKicker}
              </span>
              <span
                ref={odometerRef}
                className="font-sans text-[40px] font-black leading-[0.95] tracking-[-0.04em] tabular-nums lg:text-[56px]"
              >
                {`${displayNum}${targetSuffix}`}
              </span>
              <span className="font-sans text-xs font-bold leading-snug lg:text-[13px]">
                {t(profile.experienceLabel)}
              </span>
            </MechanicalStamp>

            {/* Location Tile */}
            <MechanicalStamp
              delay={0.13}
              className="flex flex-col justify-between gap-2 border-2 border-black bg-info p-4 text-info-foreground shadow-[5px_5px_0px_#000000] lg:gap-3 lg:p-6 lg:shadow-[6px_6px_0px_#000000]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-black uppercase tracking-[0.12em] lg:text-[11px]">
                  {dict.about.locKicker}
                </span>
                <MapPin
                  className="size-3.5 shrink-0 lg:size-4"
                  strokeWidth={2.5}
                />
              </div>
              <span className="font-sans text-2xl font-black leading-[1.05] lg:text-3xl">
                {profile.locationCity}
              </span>
              <span className="font-sans text-xs font-bold leading-snug lg:text-[13px]">
                {t(profile.locationMeta)}
              </span>
            </MechanicalStamp>
          </div>

          {/* CRAFT.TS Code Card */}
          <MechanicalStamp delay={0.18} className="flex flex-1 flex-col">
            <CraftCodeCard craftObject={profile.craftObject} />
          </MechanicalStamp>
        </div>
      </div>
    </section>
  );
}
