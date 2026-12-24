"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  BlockWipeHeading,
  MechanicalStamp,
  PillStamp,
} from "@/components/motion/mechanical-reveal";
import { ScrambleText } from "@/components/motion/scramble-text";
import {
  SKILLS_DATA,
  type SkillCategory,
  type SkillItem,
} from "@/data/skills";
import { SKILL_CATEGORY_META } from "@/lib/design-maps";
import { useLanguage } from "@/lib/i18n";
import { MOTION_CONFIG } from "@/lib/motion-config";
import { useOverlay } from "@/lib/overlay-context";
import { cn } from "@/lib/utils";

interface ToolkitBoardProps {
  skills?: SkillItem[];
  onSelectSkill?: (slug: string) => void;
}

export function ToolkitBoard({
  skills = SKILLS_DATA,
  onSelectSkill,
}: ToolkitBoardProps) {
  const { dict, locale } = useLanguage();
  const { activeSkillSlug, openSkillOverlay } = useOverlay();
  const [activeCategory, setActiveCategory] =
    React.useState<SkillCategory | null>(null);
  const [rotations, setRotations] = React.useState<number[]>(() =>
    skills.map((_, idx) => (idx % 2 === 0 ? -1.5 : 1.5))
  );

  // Acak arah awal & besar sudut (1°, 1.5°, 2°) di client dengan arah selalu selang-seling
  React.useEffect(() => {
    const startSign = Math.random() < 0.5 ? -1 : 1;
    const angles = [1, 1.5, 2];
    setRotations(
      skills.map((_, idx) => {
        const sign = idx % 2 === 0 ? startSign : -startSign;
        const angle = angles[Math.floor(Math.random() * angles.length)];
        return sign * angle;
      })
    );
  }, [skills]);

  const toggleCategory = (cat: SkillCategory) => {
    setActiveCategory((prev) => (prev === cat ? null : cat));
  };

  const handleStickerClick = (skill: SkillItem) => {
    if (onSelectSkill) {
      onSelectSkill(skill.slug);
      return;
    }
    openSkillOverlay(skill.slug);
  };

  const counts: Record<SkillCategory, number> = {
    frontend: skills.filter((s) => s.category === "frontend").length,
    backend: skills.filter((s) => s.category === "backend").length,
    tools: skills.filter((s) => s.category === "tools").length,
  };

  const legendItems: { category: SkillCategory; label: string }[] = [
    { category: "frontend", label: dict.toolkit.legendFrontend },
    { category: "backend", label: dict.toolkit.legendBackend },
    { category: "tools", label: dict.toolkit.legendTools },
  ];

  const summaryCells: {
    category: SkillCategory;
    title: string;
    desc: string;
  }[] = [
    {
      category: "frontend",
      title: dict.toolkit.summaryFrontend,
      desc:
        locale === "en"
          ? "Modular interfaces, design systems, & rendering performance."
          : "Antarmuka modular, design system, & performa rendering.",
    },
    {
      category: "backend",
      title: dict.toolkit.summaryBackend,
      desc:
        locale === "en"
          ? "Scalable RESTful APIs, relational & NoSQL storage."
          : "RESTful API scalable, relasional & NoSQL.",
    },
    {
      category: "tools",
      title: dict.toolkit.summaryTools,
      desc:
        locale === "en"
          ? "Version control, API testing, & UI design."
          : "Kontrol versi, pengujian API, & desain UI.",
    },
  ];

  const formatCount = (num: number) =>
    `${String(num).padStart(2, "0")} TOOLS`;

  return (
    <section
      id="toolkit"
      aria-labelledby="toolkit-heading"
      className="relative flex w-full flex-col items-center gap-6 border-b-2 border-border bg-card px-5 py-12 md:px-10 md:py-16 lg:gap-10 lg:px-16 lg:py-24"
    >
      {/* Header & Interactive Legend Filter */}
      <div className="flex w-full flex-col items-start justify-between gap-4 lg:flex-row lg:items-end lg:gap-6">
        <div className="flex flex-col items-start gap-2.5 lg:gap-3">
          <PillStamp
            rotate={-1}
            className="border-2 border-border bg-primary px-2.5 py-1 text-primary-foreground shadow-brutal-pill lg:px-3 lg:py-[5px]"
          >
            <span className="block font-mono text-[11px] font-black uppercase leading-none tracking-[0.14em] lg:text-xs">
              <ScrambleText text={dict.toolkit.pill} />
            </span>
          </PillStamp>
          <BlockWipeHeading>
            <h2
              id="toolkit-heading"
              className="font-sans text-3xl font-black leading-[1.06] tracking-[-0.03em] text-foreground md:text-4xl lg:text-5xl lg:leading-[1.04]"
            >
              <ScrambleText text={dict.toolkit.heading} />
            </h2>
          </BlockWipeHeading>
        </div>

        {/* 3 Filter Legend Chips */}
        <div
          role="group"
          aria-label="Filter tech stack category"
          className="flex flex-wrap items-center gap-2 pt-1 lg:gap-4 lg:pt-0"
        >
          {legendItems.map((item) => {
            const isSelected = activeCategory === item.category;
            return (
              <button
                key={item.category}
                type="button"
                onClick={() => toggleCategory(item.category)}
                aria-pressed={isSelected}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 border-2 border-border px-2.5 py-1 font-mono text-[10px] font-bold uppercase transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:gap-2 lg:px-3 lg:py-1.5 lg:text-xs",
                  isSelected
                    ? "bg-foreground text-background shadow-none"
                    : "bg-background text-foreground shadow-brutal-sm hover:bg-muted"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-2.5 border-2 border-border lg:size-3",
                    SKILL_CATEGORY_META[item.category].swatch
                  )}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Toolkit Drafting Board Frame */}
      <MechanicalStamp className="relative flex w-full flex-col border-2 border-border bg-background shadow-brutal-lg lg:shadow-brutal-board">
        {/* Corner Sticker (Desktop/Tablet) */}
        <PillStamp
          rotate={2}
          delay={0.08}
          className="absolute -top-[18px] right-7 z-10 hidden border-2 border-border bg-secondary px-3.5 py-[5px] text-secondary-foreground shadow-brutal-pill sm:block"
        >
          <span className="block font-mono text-[11px] font-black uppercase leading-none tracking-[0.12em]">
            {`FULLSTACK READY • ${formatCount(skills.length)}`}
          </span>
        </PillStamp>

        {/* Window Bar Header */}
        <div className="flex w-full items-center justify-between border-b-2 border-border bg-muted px-4 py-2.5 lg:px-6 lg:py-3.5">
          <div className="flex items-center gap-2.5 lg:gap-3.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full border-2 border-border bg-primary lg:size-3" />
              <span className="size-2.5 rounded-full border-2 border-border bg-secondary lg:size-3" />
              <span className="size-2.5 rounded-full border-2 border-border bg-info lg:size-3" />
            </div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-foreground lg:text-xs">
              <span className="sm:hidden">STACK_WALL.TSX</span>
              <span className="hidden sm:inline">
                {dict.toolkit.windowTitle}
              </span>
            </span>
          </div>

          <span className="font-mono text-[10px] font-black uppercase text-muted-foreground sm:hidden">
            {formatCount(skills.length)}
          </span>
        </div>

        {/* Dot-Grid Sticker Wall */}
        <div className="relative flex w-full flex-wrap items-center justify-center gap-2.5 bg-background bg-pattern-dot px-4 py-7 sm:px-8 sm:py-10 lg:gap-[18px] lg:p-[52px]">
          {skills.map((skill, idx) => {
            const isDimmed =
              activeCategory !== null && skill.category !== activeCategory;
            const isHighlighted =
              activeCategory !== null && skill.category === activeCategory;
            const isMorphingOut = activeSkillSlug === skill.slug;
            const stickerRotation =
              rotations[idx] ?? (idx % 2 === 0 ? -1.5 : 1.5);

            return (
              <motion.button
                key={skill.slug}
                type="button"
                layoutId={
                  MOTION_CONFIG.sharedLayoutStackOverlay && !isMorphingOut
                    ? `stack-plaque-${skill.slug}`
                    : undefined
                }
                animate={{
                  opacity: isMorphingOut ? 0 : isDimmed ? 0.25 : 1,
                  scale: isHighlighted ? 1.06 : 1,
                  rotate: stickerRotation,
                }}
                whileHover={{
                  rotate: 0,
                  scale: isHighlighted ? 1.08 : 1.03,
                }}
                transition={{
                  type: "spring",
                  stiffness: 420,
                  damping: 32,
                  opacity: { duration: 0.18 },
                }}
                onClick={() => handleStickerClick(skill)}
                className={cn(
                  "relative cursor-pointer border-2 border-border px-3 py-1.5 font-sans text-xs font-black shadow-brutal-pill focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:px-[22px] lg:py-3 lg:text-[15px] lg:shadow-brutal",
                  "hover:z-10 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
                  SKILL_CATEGORY_META[skill.category].surface
                )}
              >
                {skill.name}
              </motion.button>
            );
          })}
        </div>

        {/* 3-Column Summary Footer Strip */}
        <div className="grid w-full grid-cols-1 border-t-2 border-border bg-card lg:grid-cols-3">
          {summaryCells.map((cell, idx) => {
            const Icon = SKILL_CATEGORY_META[cell.category].icon;
            const isSelected = activeCategory === cell.category;

            return (
              <button
                key={cell.category}
                type="button"
                onClick={() => toggleCategory(cell.category)}
                className={cn(
                  "flex cursor-pointer flex-col gap-1.5 p-4 text-left transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring lg:gap-2 lg:p-[22px]",
                  idx < summaryCells.length - 1 &&
                    "border-b-2 border-border lg:border-b-0 lg:border-r-2",
                  isSelected && "bg-muted"
                )}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "flex size-6 items-center justify-center border-2 border-border lg:size-7",
                        SKILL_CATEGORY_META[cell.category].surface
                      )}
                    >
                      <Icon className="size-3.5 lg:size-4" strokeWidth={2.5} />
                    </span>
                    <span className="font-sans text-xs font-black uppercase tracking-[0.08em] text-foreground">
                      {cell.title}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] font-bold uppercase text-muted-foreground lg:text-[11px]">
                    {formatCount(counts[cell.category])}
                  </span>
                </div>
                <p className="hidden font-sans text-[13px] font-medium leading-[1.45] text-muted-foreground sm:block">
                  {cell.desc}
                </p>
              </button>
            );
          })}
        </div>
      </MechanicalStamp>
    </section>
  );
}
