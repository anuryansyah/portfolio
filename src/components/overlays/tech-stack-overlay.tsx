"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Database,
  Image as ImageIcon,
  Layers,
  Lock,
  Wrench,
  X,
} from "lucide-react";
import {
  PROJECTS_DATA,
  type ProjectAccentToken,
  type ProjectItem,
} from "@/data/projects";
import { SKILLS_DATA, type SkillCategory } from "@/data/skills";
import { useLanguage } from "@/lib/i18n";
import { MOTION_CONFIG } from "@/lib/motion-config";
import { useOverlay } from "@/lib/overlay-context";
import { cn } from "@/lib/utils";

const CATEGORY_META: Record<
  SkillCategory,
  {
    surface: string;
    labelId: string;
    labelEn: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  }
> = {
  frontend: {
    surface: "bg-primary text-primary-foreground",
    labelId: "FRONTEND & UI",
    labelEn: "FRONTEND & UI",
    icon: Layers,
  },
  backend: {
    surface: "bg-secondary text-secondary-foreground",
    labelId: "BACKEND & DATABASE",
    labelEn: "BACKEND & DATABASE",
    icon: Database,
  },
  tools: {
    surface: "bg-info text-info-foreground",
    labelId: "ARSITEKTUR & TOOLS",
    labelEn: "ARCHITECTURE & TOOLS",
    icon: Wrench,
  },
};

const PROJECT_ACCENT_BG: Record<ProjectAccentToken, string> = {
  primary: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  info: "bg-info text-info-foreground",
  success: "bg-success text-success-foreground",
};

function getDeckRotation(index: number, total: number): number {
  if (total <= 1) return 0;
  if (total === 2) return index === 0 ? -1.5 : 1.5;
  if (index === 0) return -2;
  if (index === total - 1) return 2;
  return index % 2 === 1 ? 0 : -1;
}

const FALLBACK_USE_CASES: Record<string, string[]> = {
  mysql: ["Relational Schema", "Transactional Data", "Query Optimization"],
  mongodb: ["Document Schema", "Activity Logs", "Flexible Indexing"],
};

export function TechStackOverlay() {
  const { activeSkillSlug, closeSkillOverlay, openProjectModal } = useOverlay();
  const { locale, t } = useLanguage();
  const [hoveredSlug, setHoveredSlug] = React.useState<string | null>(null);
  const [activeSlide, setActiveSlide] = React.useState(0);
  const swipeRef = React.useRef<HTMLDivElement | null>(null);

  const skill = React.useMemo(
    () => SKILLS_DATA.find((item) => item.slug === activeSkillSlug) ?? null,
    [activeSkillSlug]
  );

  const matchedProjects: ProjectItem[] = React.useMemo(() => {
    if (!skill) return [];
    return skill.projectSlugs
      .map((slug) => PROJECTS_DATA.find((p) => p.slug === slug))
      .filter((p): p is ProjectItem => Boolean(p));
  }, [skill]);

  // Lock body scroll while overlay is open
  React.useEffect(() => {
    if (!skill) return;
    setHoveredSlug(null);
    setActiveSlide(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [skill]);

  const handleOpenProject = (slug: string) => {
    openProjectModal(slug);
  };

  const handleGoToContact = () => {
    closeSkillOverlay();
    window.setTimeout(() => {
      const el = document.getElementById("contact");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 160);
  };

  const handleMobileScroll = () => {
    const container = swipeRef.current;
    if (!container) return;
    const cardWidth = 328; // 312px card + 16px gap
    const idx = Math.round(container.scrollLeft / cardWidth);
    setActiveSlide(Math.max(0, Math.min(matchedProjects.length - 1, idx)));
  };

  const scrollToSlide = (idx: number) => {
    const container = swipeRef.current;
    if (!container) return;
    container.scrollTo({ left: idx * 328, behavior: "smooth" });
    setActiveSlide(idx);
  };

  return (
    <AnimatePresence>
      {skill && (
        <motion.div
          key="tech-stack-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`Projects using ${skill.name}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.2 } }}
          exit={{ opacity: 0, transition: { duration: 0.18 } }}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeSkillOverlay();
          }}
          className="fixed inset-0 z-[60] flex h-[100dvh] w-full flex-col justify-between overflow-y-auto overflow-x-clip bg-dark-surface text-white"
        >
          {/* ================= TOP FLOATING BAR ================= */}
          <div className="relative z-10 flex w-full shrink-0 flex-col gap-3 px-5 pb-2 pt-6 lg:h-[112px] lg:flex-row lg:items-center lg:justify-between lg:px-16 lg:py-0">
            <div className="flex w-full items-center justify-between gap-4 lg:w-auto lg:justify-start lg:gap-5">
              {/* Shared-Element Morphed Tech Plaque */}
              <motion.div
                layoutId={
                  MOTION_CONFIG.sharedLayoutStackOverlay
                    ? `stack-plaque-${skill.slug}`
                    : undefined
                }
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className={cn(
                  "flex -rotate-1 items-center gap-2 border-2 border-white px-3.5 py-2 shadow-[4px_4px_0px_#ffffff] lg:gap-2.5 lg:px-5 lg:py-2.5 lg:shadow-[5px_5px_0px_#ffffff]",
                  CATEGORY_META[skill.category].surface
                )}
              >
                {React.createElement(CATEGORY_META[skill.category].icon, {
                  className: "size-4 lg:size-[18px]",
                  strokeWidth: 2.75,
                })}
                <span className="font-sans text-base font-black leading-none lg:text-xl">
                  {skill.name}
                </span>
              </motion.div>

              {/* Desktop Meta Stack */}
              <div className="hidden flex-col gap-0.5 lg:flex">
                <span className="font-mono text-xs font-black uppercase tracking-[0.14em] text-secondary">
                  {locale === "en"
                    ? `${CATEGORY_META[skill.category].labelEn} • USED IN ${String(
                        matchedProjects.length
                      ).padStart(2, "0")} PROJECTS`
                    : `${CATEGORY_META[skill.category].labelId} • DIPAKAI DI ${String(
                        matchedProjects.length
                      ).padStart(2, "0")} PROYEK`}
                </span>
                <span className="max-w-[580px] font-sans text-sm font-medium text-neutral-300">
                  {t(skill.context)}
                </span>
              </div>

              {/* Mobile ESC Close */}
              <button
                type="button"
                onClick={closeSkillOverlay}
                aria-label={locale === "en" ? "Close overlay" : "Tutup overlay"}
                className="inline-flex cursor-pointer items-center gap-1.5 border-2 border-white bg-secondary px-3 py-2 font-mono text-[11px] font-black uppercase text-secondary-foreground shadow-[3px_3px_0px_#ffffff] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none lg:hidden"
              >
                <span>ESC</span>
                <X className="size-3.5" strokeWidth={3} />
              </button>
            </div>

            {/* Mobile Meta Stack */}
            <div className="flex flex-col gap-0.5 pt-1 lg:hidden">
              <span className="font-mono text-[10px] font-black uppercase tracking-[0.14em] text-secondary">
                {locale === "en"
                  ? `${CATEGORY_META[skill.category].labelEn} • ${String(
                      matchedProjects.length
                    ).padStart(2, "0")} PROJECTS`
                  : `${CATEGORY_META[skill.category].labelId} • ${String(
                      matchedProjects.length
                    ).padStart(2, "0")} PROYEK`}
              </span>
              <span className="font-sans text-xs font-medium leading-snug text-neutral-300">
                {t(skill.context)}
              </span>
            </div>

            {/* Desktop ESC Close */}
            <button
              type="button"
              onClick={closeSkillOverlay}
              aria-label={locale === "en" ? "Close overlay" : "Tutup overlay"}
              className="hidden cursor-pointer items-center gap-2 border-2 border-white bg-secondary px-4 py-2.5 font-mono text-xs font-black uppercase text-secondary-foreground shadow-[4px_4px_0px_#ffffff] transition-all hover:brightness-95 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none lg:inline-flex"
            >
              <span>ESC</span>
              <X className="size-[17px]" strokeWidth={3} />
            </button>
          </div>

          {/* ================= CENTER DECK AREA ================= */}
          {matchedProjects.length === 0 ? (
            /* Opsi A — Internal & Client Systems (NDA) + Use-Case Tags + CTA Kontak */
            <div
              onClick={(e) => {
                if (e.target === e.currentTarget) closeSkillOverlay();
              }}
              className="relative z-10 flex flex-1 items-center justify-center px-5 py-8 lg:px-16"
            >
              <motion.div
                initial={{ opacity: 0, y: -16, scale: 1.04 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.3, delay: 0.1 },
                }}
                className="flex w-full max-w-[560px] flex-col gap-5 border-2 border-black bg-card p-6 text-card-foreground shadow-[10px_10px_0px_var(--secondary)] lg:p-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 border-2 border-border bg-secondary px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-[0.12em] text-secondary-foreground">
                    <Lock className="size-3" strokeWidth={2.75} />
                    <span>
                      {locale === "en"
                        ? "INTERNAL & CLIENT SYSTEMS (NDA)"
                        : "PROYEK INTERNAL & KLIEN (NDA)"}
                    </span>
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-sans text-2xl font-black leading-tight text-foreground">
                    {locale === "en"
                      ? `Production Experience with ${skill.name}`
                      : `Pengalaman Produksi dengan ${skill.name}`}
                  </h3>
                  <p className="font-sans text-sm font-medium leading-relaxed text-muted-foreground">
                    {t(skill.context)}
                  </p>
                </div>

                {/* Use-Case Tags */}
                <div className="flex flex-wrap gap-2">
                  {(
                    FALLBACK_USE_CASES[skill.slug] ?? [
                      "Production Systems",
                      "Enterprise Architecture",
                      "Team Workflow",
                    ]
                  ).map((tag) => (
                    <span
                      key={tag}
                      className="border-2 border-border bg-muted px-2.5 py-1 font-mono text-[11px] font-bold text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-border pt-4">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
                    {locale === "en"
                      ? "NOT IN PUBLIC SHOWCASE"
                      : "TIDAK TERMASUK SHOWCASE PUBLIK"}
                  </span>
                  <button
                    type="button"
                    onClick={handleGoToContact}
                    className="inline-flex cursor-pointer items-center gap-2 border-2 border-border bg-primary px-4 py-2.5 font-sans text-xs font-black uppercase tracking-[0.06em] text-primary-foreground shadow-brutal-pill transition-all hover:brightness-95 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                  >
                    <span>
                      {locale === "en"
                        ? "ASK ABOUT THIS EXPERIENCE"
                        : "TANYAKAN PENGALAMAN INI"}
                    </span>
                    <ArrowRight className="size-3.5" strokeWidth={2.75} />
                  </button>
                </div>
              </motion.div>
            </div>
          ) : (
            <>
              {/* Desktop Fanned Card Deck (>= 1024px) */}
              <div
                onClick={(e) => {
                  if (e.target === e.currentTarget) closeSkillOverlay();
                }}
                className="relative z-10 hidden flex-1 flex-wrap items-center justify-center gap-7 px-12 py-6 lg:flex xl:gap-8 xl:px-16"
              >
                {matchedProjects.map((project, idx) => {
                  const baseRot = getDeckRotation(idx, matchedProjects.length);
                  const isHovered = hoveredSlug === project.slug;
                  const isSiblingDimmed =
                    hoveredSlug !== null && hoveredSlug !== project.slug;

                  return (
                    <motion.article
                      key={project.slug}
                      onMouseEnter={() => setHoveredSlug(project.slug)}
                      onMouseLeave={() => setHoveredSlug(null)}
                      onClick={() => handleOpenProject(project.slug)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleOpenProject(project.slug);
                        }
                      }}
                      initial={
                        MOTION_CONFIG.techDeckFanIn
                          ? { opacity: 0, x: -12, y: -22, scale: 1.04, rotate: baseRot }
                          : { opacity: 1, rotate: baseRot }
                      }
                      animate={{
                        opacity: isSiblingDimmed ? 0.72 : 1,
                        x: 0,
                        y: isHovered ? -10 : 0,
                        scale: 1,
                        rotate: isHovered ? 0 : baseRot,
                        transition: {
                          opacity: { duration: 0.22, delay: hoveredSlug ? 0 : 0.12 + idx * 0.06 },
                          y: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
                          rotate: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
                          x: { duration: 0.3, delay: 0.12 + idx * 0.06 },
                          scale: { duration: 0.3, delay: 0.12 + idx * 0.06 },
                        },
                      }}
                      className="group flex w-[340px] cursor-pointer flex-col border-2 border-black bg-card text-card-foreground shadow-[10px_10px_0px_var(--secondary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary xl:w-[375px]"
                    >
                      {/* Card Visual Header */}
                      <div
                        className={cn(
                          "relative flex h-[196px] flex-col justify-between border-b-2 border-black p-5",
                          PROJECT_ACCENT_BG[project.accentToken]
                        )}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="border-2 border-black bg-card px-2 py-0.5 font-mono text-[10px] font-black uppercase text-foreground">
                            {`${project.number} // ${t(project.category)}`}
                          </span>
                          <span className="font-mono text-[10px] font-black uppercase opacity-80">
                            {project.period}
                          </span>
                        </div>

                        <motion.div
                          layoutId={
                            MOTION_CONFIG.sharedLayoutProjectModal
                              ? `project-visual-${project.slug}`
                              : undefined
                          }
                          className="flex h-[108px] w-full flex-col items-center justify-center gap-1.5 overflow-clip border-2 border-black bg-card text-foreground shadow-[4px_4px_0px_#000000]"
                        >
                          {project.screenshots[0]?.src ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={project.screenshots[0].src}
                              alt={t(project.title)}
                              className="size-full object-cover"
                            />
                          ) : (
                            <>
                              <ImageIcon className="size-5" strokeWidth={2.25} />
                              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
                                {project.stickerLabel}
                              </span>
                            </>
                          )}
                        </motion.div>
                      </div>

                      {/* Card Content Body */}
                      <div className="flex flex-1 flex-col justify-between gap-2.5 bg-card p-6">
                        <div className="space-y-1.5">
                          <span className="block font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
                            {project.role}
                          </span>
                          <h3 className="font-sans text-[21px] font-black leading-[1.18] text-foreground">
                            {t(project.title)}
                          </h3>
                          <p className="line-clamp-3 font-sans text-sm font-medium leading-normal text-muted-foreground">
                            {t(project.summary)}
                          </p>
                        </div>

                        <div className="mt-2 flex items-center justify-between border-t-2 border-border pt-3">
                          <span className="font-mono text-xs font-black uppercase tracking-[0.08em] text-foreground">
                            {locale === "en" ? "OPEN CASE STUDY" : "BUKA STUDI KASUS"}
                          </span>
                          <span className="flex size-7 items-center justify-center rounded-full border-2 border-border bg-secondary text-secondary-foreground transition-transform group-hover:rotate-12">
                            <ArrowUpRight className="size-3.5" strokeWidth={2.75} />
                          </span>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>

              {/* Mobile & Tablet Horizontal Swipe Deck (< 1024px) */}
              <div className="relative z-10 flex flex-1 flex-col justify-center lg:hidden">
                <div
                  ref={swipeRef}
                  onScroll={handleMobileScroll}
                  className="flex w-full snap-x snap-mandatory items-center gap-4 overflow-x-auto px-5 py-4"
                >
                  {matchedProjects.map((project) => (
                    <article
                      key={project.slug}
                      onClick={() => handleOpenProject(project.slug)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleOpenProject(project.slug);
                        }
                      }}
                      className="flex w-[312px] shrink-0 snap-center cursor-pointer flex-col border-2 border-black bg-card text-card-foreground shadow-[8px_8px_0px_var(--secondary)]"
                    >
                      <div
                        className={cn(
                          "flex h-[176px] flex-col justify-between border-b-2 border-black p-4",
                          PROJECT_ACCENT_BG[project.accentToken]
                        )}
                      >
                        <span className="w-fit border-2 border-black bg-card px-2 py-0.5 font-mono text-[10px] font-black uppercase text-foreground">
                          {`${project.number} // ${t(project.category)}`}
                        </span>
                        <div className="flex h-[100px] w-full flex-col items-center justify-center gap-1 overflow-clip border-2 border-black bg-card text-foreground shadow-[3px_3px_0px_#000000]">
                          {project.screenshots[0]?.src ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={project.screenshots[0].src}
                              alt={t(project.title)}
                              className="size-full object-cover"
                            />
                          ) : (
                            <>
                              <ImageIcon className="size-4" strokeWidth={2.25} />
                              <span className="font-mono text-[9px] font-bold uppercase text-muted-foreground">
                                {project.stickerLabel}
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 bg-card p-5">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
                          {project.role}
                        </span>
                        <h3 className="font-sans text-xl font-black leading-[1.15] text-foreground">
                          {t(project.title)}
                        </h3>
                        <p className="line-clamp-3 font-sans text-xs font-medium leading-normal text-muted-foreground">
                          {t(project.summary)}
                        </p>
                        <div className="mt-1 flex items-center justify-between border-t-2 border-border pt-3">
                          <span className="font-mono text-[11px] font-black uppercase text-foreground">
                            {locale === "en" ? "VIEW DETAIL" : "LIHAT DETAIL"}
                          </span>
                          <ArrowUpRight className="size-4 text-foreground" strokeWidth={2.75} />
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Pagination Dots Only (tanpa teks hint, 1:1 Wonder) */}
                {matchedProjects.length > 1 && (
                  <div className="flex items-center justify-center gap-2 pb-7 pt-2">
                    {matchedProjects.map((project, idx) => (
                      <button
                        key={project.slug}
                        type="button"
                        onClick={() => scrollToSlide(idx)}
                        aria-label={`Slide ${idx + 1}`}
                        className={cn(
                          "h-2 cursor-pointer transition-all",
                          activeSlide === idx
                            ? "w-6 border border-white bg-secondary"
                            : "w-2 bg-neutral-500"
                        )}
                      />
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {/* Desktop Bottom Spacer */}
          <div className="hidden h-12 w-full shrink-0 lg:block" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
