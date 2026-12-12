"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";
import {
  BlockWipeHeading,
  PillStamp,
  ZigzagSlideIn,
} from "@/components/motion/mechanical-reveal";
import {
  PROJECTS_DATA,
  type ProjectAccentToken,
  type ProjectItem,
} from "@/data/projects";
import { useLanguage } from "@/lib/i18n";
import { MOTION_CONFIG } from "@/lib/motion-config";
import { useOverlay } from "@/lib/overlay-context";
import { cn } from "@/lib/utils";

const ACCENT_SURFACE: Record<ProjectAccentToken, string> = {
  primary: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  info: "bg-info text-info-foreground",
  success: "bg-success text-success-foreground",
};

const ACCENT_STICKER_SHADOW: Record<ProjectAccentToken, string> = {
  primary: "shadow-[3px_3px_0px_var(--primary)]",
  secondary: "shadow-[3px_3px_0px_var(--secondary)]",
  info: "shadow-[3px_3px_0px_var(--info)]",
  success: "shadow-[3px_3px_0px_var(--success)]",
};

interface ProjectsZigzagProps {
  projects?: ProjectItem[];
  onSelectProject?: (slug: string) => void;
}

export function ProjectsZigzag({
  projects = PROJECTS_DATA,
  onSelectProject,
}: ProjectsZigzagProps) {
  const { dict, t } = useLanguage();
  const { activeProjectSlug, openProjectModal } = useOverlay();

  const handleOpenDetail = (project: ProjectItem) => {
    if (onSelectProject) {
      onSelectProject(project.slug);
      return;
    }
    openProjectModal(project.slug);
  };

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="relative flex w-full flex-col gap-7 overflow-clip border-b-2 border-border bg-background bg-pattern-milimeter px-5 py-12 md:px-10 md:py-16 lg:gap-11 lg:px-16 lg:py-24"
    >
      {/* Header Row */}
      <div className="relative z-10 flex w-full flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:gap-6">
        <div className="flex flex-col items-start gap-2.5 lg:gap-3">
          <PillStamp
            rotate={1}
            className="border-2 border-border bg-secondary px-2.5 py-1 text-secondary-foreground shadow-brutal-pill lg:px-3 lg:py-[5px]"
          >
            <span className="block font-mono text-[11px] font-black uppercase leading-none tracking-[0.14em] lg:text-xs">
              {dict.works.pill}
            </span>
          </PillStamp>
          <BlockWipeHeading>
            <h2
              id="works-heading"
              className="font-sans text-3xl font-black leading-[1.06] tracking-[-0.03em] text-foreground md:text-4xl lg:text-5xl lg:leading-[1.04]"
            >
              {dict.works.heading}
            </h2>
          </BlockWipeHeading>
        </div>

        <span className="hidden font-mono text-xs font-black uppercase tracking-[0.12em] text-muted-foreground sm:block lg:text-[13px]">
          {dict.works.count}
        </span>
      </div>

      {/* Zigzag Project List */}
      <div className="relative z-10 flex w-full flex-col gap-6 lg:gap-9">
        {projects.map((project, index) => {
          const isVisualLeftDesktop = index % 2 === 1;
          const coverSrc = project.screenshots[0]?.src;
          const secondaryLabel =
            project.secondaryCtaLabel === "Live Demo"
              ? dict.works.liveDemo
              : dict.works.preview;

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
                        ACCENT_SURFACE[project.accentToken]
                      )}
                    >
                      {`${project.number} // ${t(project.category)}`}
                    </motion.span>
                    <span className="inline-block border-2 border-border bg-background px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-muted-foreground lg:px-2.5 lg:py-1 lg:text-[11px]">
                      {project.period}
                    </span>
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
                      <span
                        key={tech}
                        className="inline-block border-2 border-border bg-muted px-2 py-0.5 font-sans text-[11px] font-bold text-foreground lg:px-2.5 lg:py-[5px] lg:text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => handleOpenDetail(project)}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-2 border-2 border-border px-4 py-2.5 font-sans text-xs font-black uppercase tracking-[0.06em] shadow-brutal transition-all hover:brightness-95 active:translate-x-[4px] active:translate-y-[4px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:px-5 lg:py-3 lg:text-[13px]",
                      ACCENT_SURFACE[project.accentToken]
                    )}
                  >
                    <span>{dict.works.viewDetail}</span>
                    <ArrowUpRight className="size-[15px]" strokeWidth={2.75} />
                  </button>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border-2 border-border bg-background px-4 py-2.5 font-sans text-xs font-bold uppercase tracking-[0.06em] text-foreground shadow-brutal transition-all hover:bg-muted active:translate-x-[4px] active:translate-y-[4px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:px-[18px] lg:py-3 lg:text-[13px]"
                    >
                      <span>{secondaryLabel}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleOpenDetail(project)}
                      className="inline-flex cursor-pointer items-center gap-2 border-2 border-border bg-background px-4 py-2.5 font-sans text-xs font-bold uppercase tracking-[0.06em] text-foreground shadow-brutal transition-all hover:bg-muted active:translate-x-[4px] active:translate-y-[4px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:px-[18px] lg:py-3 lg:text-[13px]"
                    >
                      <span>{secondaryLabel}</span>
                    </button>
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
                      ACCENT_STICKER_SHADOW[project.accentToken]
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
