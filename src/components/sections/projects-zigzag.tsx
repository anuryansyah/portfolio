"use client";

import * as React from "react";
import { motion, useMotionValue } from "framer-motion";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";
import {
  BlockWipeHeading,
  PillStamp,
  ZigzagSlideIn,
} from "@/components/motion/mechanical-reveal";
import { ProjectCursorBadge } from "@/components/motion/project-cursor-badge";
import { ScrambleText } from "@/components/motion/scramble-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ProjectItem } from "@/data/projects";
import {
  PROJECT_ACCENT_STICKER_SHADOW,
  PROJECT_ACCENT_SURFACE,
  PROJECT_ACCENT_VARIANT,
} from "@/lib/design-maps";
import { useLanguage } from "@/lib/i18n";
import { MOTION_CONFIG } from "@/lib/motion-config";
import { useOverlay } from "@/lib/overlay-context";
import { useProjects } from "@/lib/projects-context";
import { cn } from "@/lib/utils";

interface ProjectsZigzagProps {
  projects?: ProjectItem[];
  onSelectProject?: (slug: string) => void;
}

export function ProjectsZigzag({
  projects,
  onSelectProject,
}: ProjectsZigzagProps) {
  const { dict, locale, t } = useLanguage();
  const { activeProjectSlug, openProjectModal } = useOverlay();
  const contextProjects = useProjects();
  const items = projects ?? contextProjects;

  // Custom Cursor Sticker state untuk preview gambar proyek (desktop fine pointer only)
  const [cursorVisible, setCursorVisible] = React.useState(false);
  const [isFinePointer, setIsFinePointer] = React.useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    setIsFinePointer(window.matchMedia("(pointer: fine)").matches);
  }, []);

  React.useEffect(() => {
    if (activeProjectSlug) {
      setCursorVisible(false);
    }
  }, [activeProjectSlug]);

  const handleOpenDetail = (project: ProjectItem) => {
    setCursorVisible(false);
    if (onSelectProject) {
      onSelectProject(project.slug);
      return;
    }
    openProjectModal(project.slug);
  };

  const handleVisualPointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isFinePointer || e.pointerType !== "mouse") return;
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
    setCursorVisible(true);
  };

  const handleVisualPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isFinePointer || e.pointerType !== "mouse") return;
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
  };

  const handleVisualPointerLeave = () => {
    setCursorVisible(false);
  };

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="relative flex w-full flex-col gap-7 overflow-clip border-b-2 border-border bg-background bg-pattern-milimeter px-5 py-12 md:px-10 md:py-16 lg:gap-11 lg:px-16 lg:py-24"
    >
      <ProjectCursorBadge
        visible={cursorVisible && !activeProjectSlug}
        label={locale === "en" ? "VIEW CASE" : "LIHAT DETAIL"}
        x={cursorX}
        y={cursorY}
      />

      {/* Header Row */}
      <div className="relative z-10 flex w-full flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:gap-6">
        <div className="flex flex-col items-start gap-2.5 lg:gap-3">
          <PillStamp
            rotate={1}
            className="border-2 border-border bg-secondary px-2.5 py-1 text-secondary-foreground shadow-brutal-pill lg:px-3 lg:py-[5px]"
          >
            <span className="block font-mono text-[11px] font-black uppercase leading-none tracking-[0.14em] lg:text-xs">
              <ScrambleText text={dict.works.pill} />
            </span>
          </PillStamp>
          <BlockWipeHeading>
            <h2
              id="works-heading"
              className="font-sans text-3xl font-black leading-[1.06] tracking-[-0.03em] text-foreground md:text-4xl lg:text-5xl lg:leading-[1.04]"
            >
              <ScrambleText text={dict.works.heading} />
            </h2>
          </BlockWipeHeading>
        </div>

        <span className="hidden font-mono text-xs font-black uppercase tracking-[0.12em] text-muted-foreground sm:block lg:text-[13px]">
          {`${String(items.length).padStart(2, "0")} ${
            locale === "en" ? "ARCHIVED WORKS" : "ARSIP PROYEK"
          }`}
        </span>
      </div>

      {/* Zigzag Project List */}
      <div className="relative z-10 flex w-full flex-col gap-6 lg:gap-9">
        {items.map((project, index) => {
          const isVisualLeftDesktop = index % 2 === 1;
          const coverSrc = project.screenshots[0]?.src;
          const secondaryHref = project.liveUrl || project.repoUrl;
          const secondaryLabel = project.liveUrl
            ? project.secondaryCtaLabel === "Preview"
              ? dict.works.preview
              : dict.works.liveDemo
            : "GitHub";

          return (
            <ZigzagSlideIn
              key={project.slug}
              direction={isVisualLeftDesktop ? "left" : "right"}
            >
              <article
                className={cn(
                  "flex w-full flex-col-reverse border-2 border-border bg-card shadow-brutal-lg lg:shadow-brutal-xl",
                  isVisualLeftDesktop ? "lg:flex-row-reverse" : "lg:flex-row"
                )}
              >
              {/* Copy Side */}
              <div className="flex flex-1 flex-col justify-between gap-5 p-5 md:p-7 lg:gap-6 lg:p-9">
                <div className="flex flex-col items-start gap-3 lg:gap-3.5">
                  {/* Meta Pills (flat, zero shadow) */}
                  <div className="flex flex-wrap items-center gap-2 lg:gap-2.5">
                    <motion.span
                      layoutId={
                        MOTION_CONFIG.sharedLayoutProjectModal &&
                        activeProjectSlug !== project.slug
                          ? `project-category-${project.slug}`
                          : undefined
                      }
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className={cn(
                        "inline-block border-2 border-border px-2 py-0.5 font-mono text-[10px] font-black uppercase tracking-[0.12em] lg:px-2.5 lg:py-1 lg:text-[11px]",
                        PROJECT_ACCENT_SURFACE[project.accentToken]
                      )}
                    >
                      {`${project.number} // ${t(project.category)}`}
                    </motion.span>
                    <motion.span
                      layoutId={
                        MOTION_CONFIG.sharedLayoutProjectModal &&
                        activeProjectSlug !== project.slug
                          ? `project-period-${project.slug}`
                          : undefined
                      }
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="inline-block border-2 border-border bg-background px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-muted-foreground lg:px-2.5 lg:py-1 lg:text-[11px]"
                    >
                      {project.period}
                    </motion.span>
                  </div>

                  {/* Title & Summary */}
                  <motion.h3
                    layoutId={
                      MOTION_CONFIG.sharedLayoutProjectModal &&
                      activeProjectSlug !== project.slug
                        ? `project-title-${project.slug}`
                        : undefined
                    }
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="font-sans text-[22px] font-black leading-[1.15] tracking-[-0.02em] text-foreground md:text-[26px] lg:text-[32px] lg:leading-[1.12]"
                  >
                    {t(project.title)}
                  </motion.h3>
                  <p className="font-sans text-sm font-medium leading-[1.55] text-muted-foreground lg:text-[15px] lg:leading-[1.6]">
                    {t(project.summary)}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 lg:gap-2">
                    {project.stack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="muted"
                        noShadow
                        className="px-2 py-0.5 font-sans text-[11px] font-bold normal-case tracking-normal text-foreground lg:px-2.5 lg:py-[5px] lg:text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button
                    type="button"
                    variant={PROJECT_ACCENT_VARIANT[project.accentToken]}
                    onClick={() => handleOpenDetail(project)}
                    className="h-auto cursor-pointer px-4 py-2.5 font-sans text-xs font-black uppercase tracking-[0.06em] shadow-brutal hover:brightness-95 lg:px-5 lg:py-3 lg:text-[13px] [&_svg]:size-[15px]"
                  >
                    <span>{dict.works.viewDetail}</span>
                    <ArrowUpRight strokeWidth={2.75} />
                  </Button>

                  {secondaryHref && (
                    <Button
                      asChild
                      variant="outline"
                      className="h-auto bg-background px-4 py-2.5 font-sans text-xs font-bold uppercase tracking-[0.06em] text-foreground shadow-brutal lg:px-[18px] lg:py-3 lg:text-[13px]"
                    >
                      <a
                        href={secondaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>{secondaryLabel}</span>
                      </a>
                    </Button>
                  )}
                </div>
              </div>

              {/* Visual Side (Full-bleed polos tanpa pattern + shared layoutId) */}
              <motion.div
                layoutId={
                  MOTION_CONFIG.sharedLayoutProjectModal &&
                  activeProjectSlug !== project.slug
                    ? `project-visual-${project.slug}`
                    : undefined
                }
                transition={{ type: "spring", stiffness: 360, damping: 32 }}
                onClick={() => handleOpenDetail(project)}
                onPointerEnter={handleVisualPointerEnter}
                onPointerMove={handleVisualPointerMove}
                onPointerLeave={handleVisualPointerLeave}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleOpenDetail(project);
                  }
                }}
                aria-label={`${dict.works.viewDetail} ${t(project.title)}`}
                className={cn(
                  "group relative flex h-[200px] w-full shrink-0 cursor-pointer flex-col items-center justify-center gap-2.5 overflow-clip border-b-2 border-border bg-muted focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring sm:h-[260px] lg:h-auto lg:min-h-[340px] lg:w-[440px] lg:border-b-0 xl:w-[540px]",
                  MOTION_CONFIG.projectCursorBadge && isFinePointer && "lg:cursor-none",
                  isVisualLeftDesktop ? "lg:border-r-2" : "lg:border-l-2"
                )}
              >
                {/* Angled Corner Sticker with Project-Accent Hard Shadow */}
                <motion.div
                  layoutId={
                    MOTION_CONFIG.sharedLayoutProjectModal &&
                    activeProjectSlug !== project.slug
                      ? `project-sticker-${project.slug}`
                      : undefined
                  }
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  className={cn(
                    "absolute left-3.5 top-3.5 z-10 lg:top-5",
                    isVisualLeftDesktop
                      ? "lg:left-5 lg:right-auto"
                      : "lg:left-auto lg:right-5"
                  )}
                >
                  <div
                    className={cn(
                      "-rotate-2 border-2 border-border bg-foreground px-2.5 py-1 text-card dark:bg-background dark:text-foreground lg:px-3 lg:py-[5px]",
                      isVisualLeftDesktop ? "lg:-rotate-2" : "lg:rotate-2",
                      PROJECT_ACCENT_STICKER_SHADOW[project.accentToken]
                    )}
                  >
                    <span className="block font-mono text-[9px] font-bold uppercase leading-none tracking-[0.12em] lg:text-[10px]">
                      {project.stickerLabel}
                    </span>
                  </div>
                </motion.div>

                {coverSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={coverSrc}
                    alt={t(project.title)}
                    className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <>
                    <div className="flex size-11 items-center justify-center border-2 border-border bg-card text-foreground shadow-brutal-pill lg:size-14 lg:shadow-brutal">
                      <ImageIcon
                        className="size-5 lg:size-6"
                        strokeWidth={2.25}
                      />
                    </div>
                    <div className="flex flex-col items-center gap-0.5 text-center">
                      <span className="font-mono text-[10px] font-black uppercase tracking-[0.12em] text-foreground lg:text-xs">
                        PROJECT SCREENSHOT
                      </span>
                      <span className="hidden font-mono text-xs font-medium text-muted-foreground sm:block">
                        {project.slug}-preview.png • full-bleed
                      </span>
                    </div>
                  </>
                )}
              </motion.div>
              </article>
            </ZigzagSlideIn>
          );
        })}
      </div>
    </section>
  );
}
