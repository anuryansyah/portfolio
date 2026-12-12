"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Image as ImageIcon,
  Sparkles,
  X,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";
import {
  PROJECTS_DATA,
  type ProjectAccentToken,
  type ProjectItem,
} from "@/data/projects";
import { useLanguage } from "@/lib/i18n";
import { MOTION_CONFIG } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

const ACCENT_SURFACE: Record<ProjectAccentToken, string> = {
  primary: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  info: "bg-info text-info-foreground",
  success: "bg-success text-success-foreground",
};

interface ProjectDetailViewProps {
  project: ProjectItem;
  isModal?: boolean;
  disableSharedLayout?: boolean;
  onClose?: () => void;
  onSelectNext?: (slug: string) => void;
}

export function ProjectDetailView({
  project,
  isModal = false,
  disableSharedLayout = false,
  onClose,
  onSelectNext,
}: ProjectDetailViewProps) {
  const router = useRouter();
  const { locale, t } = useLanguage();
  const [activeShotIdx, setActiveShotIdx] = React.useState(0);
  const useShared = MOTION_CONFIG.sharedLayoutProjectModal && !disableSharedLayout;

  const currentIdx = PROJECTS_DATA.findIndex((p) => p.slug === project.slug);
  const nextProject =
    PROJECTS_DATA[(currentIdx + 1) % PROJECTS_DATA.length] ?? PROJECTS_DATA[0];

  React.useEffect(() => {
    setActiveShotIdx(0);
    if (!isModal && typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [project.slug, isModal]);

  const handleClose = React.useCallback(() => {
    if (onClose) {
      onClose();
      return;
    }
    if (isModal) {
      router.back();
      return;
    }
    router.push("/");
  }, [isModal, onClose, router]);

  // ESC closes the detail view
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleClose]);

  const handleNextProject = () => {
    if (onSelectNext) {
      onSelectNext(nextProject.slug);
      return;
    }
    router.push(`/projects/${nextProject.slug}`);
  };

  const activeShot = project.screenshots[activeShotIdx] ?? project.screenshots[0];

  const specs = [
    { label: locale === "en" ? "ROLE" : "PERAN", value: project.role },
    { label: locale === "en" ? "SECTOR" : "SEKTOR", value: project.sector },
    {
      label: locale === "en" ? "ARCHITECTURE" : "ARSITEKTUR",
      value: project.architecture,
    },
    { label: "CORE STACK", value: project.stack.slice(0, 4).join(", ") },
  ];

  return (
    <div className="flex min-h-screen w-full flex-col bg-background text-foreground">
      {/* ================= TOP STICKY BAR ================= */}
      <header className="sticky top-0 z-30 flex h-16 w-full shrink-0 items-center justify-between border-b-2 border-border bg-card px-5 lg:h-[68px] lg:px-12">
        <div className="min-w-0 truncate font-mono text-[11px] font-bold text-muted-foreground lg:text-xs">
          {`${PROFILE_DATA.domain} / projects / ${project.slug}`}
        </div>

        <div className="flex shrink-0 items-center gap-2.5 lg:gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border-2 border-border bg-primary px-3 py-2 font-sans text-[11px] font-black uppercase tracking-[0.06em] text-primary-foreground shadow-brutal-pill transition-all hover:brightness-95 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none lg:px-4 lg:py-[9px] lg:text-xs"
            >
              <span className="hidden sm:inline">LIVE PREVIEW</span>
              <span className="sm:hidden">LIVE</span>
              <ArrowUpRight className="size-3.5" strokeWidth={2.75} />
            </a>
          )}

          <button
            type="button"
            onClick={handleClose}
            aria-label={locale === "en" ? "Close project detail" : "Tutup detail proyek"}
            className="inline-flex cursor-pointer items-center gap-1.5 border-2 border-border bg-secondary px-3 py-2 font-mono text-[11px] font-black uppercase text-secondary-foreground shadow-brutal-pill transition-all hover:brightness-95 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none lg:py-[9px]"
          >
            <span>ESC</span>
            <X className="size-4" strokeWidth={3} />
          </button>
        </div>
      </header>

      {/* ================= EXPANDED HERO STAGE ================= */}
      <section
        className={cn(
          "relative flex w-full flex-col items-center gap-5 border-b-2 border-border bg-pattern-hatch px-5 py-8 md:px-10 md:py-12 lg:gap-6 lg:px-16 lg:py-14",
          ACCENT_SURFACE[project.accentToken]
        )}
      >
        {/* Main Full-Width Screenshot Frame (shared layoutId) */}
        <motion.div
          layoutId={useShared ? `project-visual-${project.slug}` : undefined}
          transition={{ type: "spring", stiffness: 360, damping: 32 }}
          className="relative z-10 flex h-[230px] w-full max-w-[1140px] flex-col items-center justify-center gap-3.5 border-2 border-black bg-card text-card-foreground shadow-[8px_8px_0px_#000000] sm:h-[330px] lg:h-[440px] lg:shadow-[10px_10px_0px_#000000]"
        >
          {/* Floating Corner Sticker */}
          <motion.div
            layoutId={useShared ? `project-sticker-${project.slug}` : undefined}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            className="absolute -right-2 -top-4 z-10 lg:-right-3 lg:-top-[18px]"
          >
            <div className="-rotate-2 border-2 border-black bg-foreground px-3 py-1 text-card shadow-[4px_4px_0px_#ffffff] dark:bg-background dark:text-foreground lg:px-4 lg:py-1.5">
              <span className="block font-mono text-[10px] font-black uppercase tracking-[0.14em] lg:text-[11px]">
                {project.stickerLabel}
              </span>
            </div>
          </motion.div>

          {activeShot?.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={activeShot.src}
              alt={`${t(project.title)} — ${activeShot.label}`}
              className="size-full object-cover"
            />
          ) : (
            <>
              <div className="flex size-14 items-center justify-center border-2 border-border bg-muted text-foreground shadow-brutal-pill lg:size-16">
                <ImageIcon className="size-6 lg:size-7" strokeWidth={2.25} />
              </div>
              <div className="flex flex-col items-center gap-1 px-4 text-center">
                <span className="font-mono text-xs font-black uppercase tracking-[0.14em] text-foreground lg:text-sm">
                  {activeShot?.label ?? "01 / PROJECT PREVIEW"}
                </span>
                <span className="font-mono text-[11px] font-bold text-muted-foreground lg:text-xs">
                  {`${project.slug}-${String(activeShotIdx + 1).padStart(2, "0")}.png • 16:9 FULL PREVIEW`}
                </span>
              </div>
            </>
          )}
        </motion.div>

        {/* 4-Tab Gallery Switcher Row */}
        <div
          role="tablist"
          aria-label="Project gallery screenshots"
          className="relative z-10 flex w-full max-w-[1140px] flex-wrap items-center justify-center gap-2 lg:gap-3"
        >
          {project.screenshots.map((shot, idx) => {
            const isSelected = activeShotIdx === idx;
            return (
              <button
                key={shot.label}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveShotIdx(idx)}
                className={cn(
                  "cursor-pointer border-2 border-black px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-none lg:px-3.5 lg:py-[7px] lg:text-[11px]",
                  isSelected
                    ? "bg-black font-black text-white shadow-[3px_3px_0px_#ffffff]"
                    : "bg-card font-bold text-card-foreground shadow-[3px_3px_0px_#000000] hover:bg-muted"
                )}
              >
                {shot.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* ================= TITLE & 4-COLUMN SPEC BAND ================= */}
      <section className="flex w-full flex-col gap-6 border-b-2 border-border bg-card px-5 py-8 md:px-10 md:py-12 lg:gap-7 lg:px-16 lg:py-14">
        <div className="flex flex-col items-start gap-3">
          {/* Flat Badges (no shadow) */}
          <div className="flex flex-wrap items-center gap-2.5">
            <motion.span
              layoutId={
                useShared ? `project-category-${project.slug}` : undefined
              }
              transition={{ type: "spring", stiffness: 360, damping: 32 }}
              className={cn(
                "inline-block border-2 border-border px-2.5 py-1 font-mono text-[11px] font-black uppercase tracking-[0.12em]",
                ACCENT_SURFACE[project.accentToken]
              )}
            >
              {`${project.number} // ${t(project.category)}`}
            </motion.span>
            <span className="inline-block border-2 border-border bg-background px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-muted-foreground">
              {project.period}
            </span>
          </div>

          <motion.h1
            layoutId={useShared ? `project-title-${project.slug}` : undefined}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            className="font-sans text-3xl font-black leading-[1.06] tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[52px] lg:leading-[1.04]"
          >
            {t(project.title)}
          </motion.h1>
        </div>

        {/* 4-Column Spec Grid */}
        <div className="grid w-full grid-cols-1 border-2 border-border bg-background shadow-brutal-lg sm:grid-cols-2 lg:grid-cols-4">
          {specs.map((spec, idx) => (
            <div
              key={spec.label}
              className={cn(
                "flex flex-col gap-1.5 p-4 lg:p-5",
                idx < specs.length - 1 &&
                  "border-b-2 border-border lg:border-b-0 lg:border-r-2",
                idx === 1 && "sm:border-r-0 lg:border-r-2",
                idx === 0 && "sm:border-r-2",
                idx === 2 && "sm:border-b-0 sm:border-r-2"
              )}
            >
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground lg:text-[11px]">
                {spec.label}
              </span>
              <span className="font-sans text-sm font-black text-foreground lg:text-base">
                {spec.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CASE STUDY 2-COLUMN BODY ================= */}
      <section className="relative grid w-full grid-cols-1 gap-8 bg-background bg-pattern-milimeter px-5 py-10 md:px-10 md:py-14 lg:grid-cols-12 lg:gap-10 lg:px-16 lg:py-[72px]">
        {/* Left Column (7 cols): Challenge + 3 Solutions */}
        <div className="relative z-10 flex flex-col gap-8 lg:col-span-7 lg:gap-9">
          {/* 01 // TANTANGAN */}
          <div className="flex flex-col gap-3 border-2 border-border bg-card p-5 shadow-brutal-lg lg:p-7">
            <span className="inline-flex self-start border-2 border-border bg-muted px-2.5 py-1 font-mono text-[11px] font-black uppercase tracking-[0.12em] text-foreground">
              {locale === "en" ? "01 // THE CHALLENGE" : "01 // TANTANGAN"}
            </span>
            <h2 className="font-sans text-xl font-black leading-[1.15] text-foreground lg:text-[26px]">
              {t(project.caseStudy.challengeTitle)}
            </h2>
            <p className="font-sans text-sm font-medium leading-[1.65] text-muted-foreground lg:text-[15px]">
              {t(project.caseStudy.challengeBody)}
            </p>
          </div>

          {/* 02 // SOLUSI & EKSEKUSI */}
          <div className="flex flex-col gap-4 lg:gap-[18px]">
            <span className="inline-flex self-start border-2 border-border bg-primary px-2.5 py-1 font-mono text-[11px] font-black uppercase tracking-[0.12em] text-primary-foreground">
              {locale === "en"
                ? "02 // SOLUTION & EXECUTION"
                : "02 // SOLUSI & EKSEKUSI"}
            </span>

            {project.caseStudy.solutions.map((step) => (
              <div
                key={step.num}
                className="flex items-start gap-4 border-2 border-border bg-card p-5 shadow-[5px_5px_0px_var(--border)] lg:gap-[18px] lg:p-[22px]"
              >
                <span className="flex size-10 shrink-0 items-center justify-center border-2 border-border bg-muted font-mono text-sm font-black text-foreground">
                  {step.num}
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-sans text-base font-black leading-snug text-foreground lg:text-lg">
                    {t(step.title)}
                  </h3>
                  <p className="font-sans text-sm font-medium leading-[1.6] text-muted-foreground">
                    {t(step.desc)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column (5 cols): Impact Highlights + Tech Stack */}
        <div className="relative z-10 flex flex-col gap-6 lg:col-span-5">
          {/* Yellow Impact Highlights Card */}
          <div className="flex flex-col gap-4 border-2 border-border bg-secondary p-5 text-secondary-foreground shadow-brutal-lg lg:gap-[18px] lg:p-7">
            <div className="flex items-center justify-between border-b-2 border-black pb-3">
              <span className="font-mono text-xs font-black uppercase tracking-[0.14em]">
                {locale === "en" ? "IMPACT HIGHLIGHTS" : "HIGHLIGHT DAMPAK"}
              </span>
              <Sparkles className="size-4" strokeWidth={2.5} />
            </div>

            <ul className="flex flex-col gap-3.5">
              {project.caseStudy.impacts.map((impact, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center border-2 border-black bg-card text-foreground">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  <span className="font-sans text-sm font-bold leading-snug">
                    {t(impact)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack Used Card */}
          <div className="flex flex-col gap-4 border-2 border-border bg-card p-5 shadow-brutal-lg lg:gap-[18px] lg:p-7">
            <div className="flex items-center justify-between border-b-2 border-border pb-3">
              <span className="font-mono text-xs font-black uppercase tracking-[0.14em] text-foreground">
                {locale === "en"
                  ? "TECHNOLOGIES USED"
                  : "TEKNOLOGI YANG DIGUNAKAN"}
              </span>
              <span className="font-mono text-[11px] font-bold text-muted-foreground">
                {`${String(project.stack.length).padStart(2, "0")} STACK`}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="inline-block border-2 border-border bg-muted px-3 py-1.5 font-sans text-xs font-black text-foreground shadow-brutal-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= BOTTOM NAVIGATION BAR ================= */}
      <footer className="flex h-20 w-full shrink-0 items-center justify-between border-t-2 border-border bg-card px-5 lg:h-[92px] lg:px-16">
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground lg:text-xs">
          {locale === "en"
            ? `PROJECT ${project.number} / ${String(PROJECTS_DATA.length).padStart(2, "0")}`
            : `PROYEK ${project.number} / ${String(PROJECTS_DATA.length).padStart(2, "0")}`}
        </span>

        <button
          type="button"
          onClick={handleNextProject}
          className="inline-flex cursor-pointer items-center gap-2.5 border-2 border-border bg-secondary px-4 py-2.5 font-sans text-xs font-black uppercase tracking-[0.06em] text-secondary-foreground shadow-brutal transition-all hover:brightness-95 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none lg:gap-3 lg:px-[22px] lg:py-[13px] lg:text-[13px]"
        >
          <span className="max-w-[200px] truncate sm:max-w-none">
            {locale === "en"
              ? `NEXT: ${nextProject.number} // ${t(nextProject.title)}`
              : `BERIKUTNYA: ${nextProject.number} // ${t(nextProject.title)}`}
          </span>
          <ArrowRight className="size-4 shrink-0" strokeWidth={2.75} />
        </button>
      </footer>
    </div>
  );
}
