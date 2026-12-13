"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ProjectDetailView } from "@/components/overlays/project-detail-view";
import type { ProjectItem } from "@/data/projects";
import { useOverlay } from "@/lib/overlay-context";
import { useProjects } from "@/lib/projects-context";

export function ProjectDetailModal() {
  const { activeProjectSlug, closeProjectModal, replaceProjectModal } =
    useOverlay();
  const projects = useProjects();
  const activeSheetRef = React.useRef<HTMLDivElement | null>(null);
  const prevSnapshotRef = React.useRef<HTMLDivElement | null>(null);

  const [prevSnapshot, setPrevSnapshot] = React.useState<{
    project: ProjectItem;
    scrollTop: number;
  } | null>(null);
  const [isNextSliding, setIsNextSliding] = React.useState(false);

  const project = React.useMemo(
    () => projects.find((item) => item.slug === activeProjectSlug) ?? null,
    [projects, activeProjectSlug]
  );

  // Reset snapshot ketika modal ditutup
  React.useEffect(() => {
    if (!activeProjectSlug) {
      setPrevSnapshot(null);
      setIsNextSliding(false);
    }
  }, [activeProjectSlug]);

  // Kunci scroll body saat modal terbuka
  React.useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [project]);

  // Pastikan posisi scroll snapshot sama persis dengan posisi scroll sebelum klik BERIKUTNYA
  React.useLayoutEffect(() => {
    if (prevSnapshot && prevSnapshotRef.current) {
      prevSnapshotRef.current.scrollTop = prevSnapshot.scrollTop;
    }
  }, [prevSnapshot]);

  const handleSelectNext = React.useCallback(
    (nextSlug: string) => {
      if (project) {
        const scrollTop = activeSheetRef.current?.scrollTop ?? 0;
        setPrevSnapshot({ project, scrollTop });
      }
      setIsNextSliding(true);
      replaceProjectModal(nextSlug);
    },
    [project, replaceProjectModal]
  );

  return (
    <>
      {project && (
        <motion.div
          key="project-detail-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={project.slug}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.18 } }}
          className="fixed inset-0 z-[60] overflow-hidden bg-background"
        >
          {/* Snapshot statis lembar sebelumnya di belakang saat transisi BERIKUTNYA (tanpa layoutId agar tidak morph balik ke list) */}
          {prevSnapshot && (
            <div
              ref={prevSnapshotRef}
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-10 overflow-y-auto overflow-x-clip bg-background"
            >
              <ProjectDetailView
                project={prevSnapshot.project}
                isModal
                disableSharedLayout
              />
            </div>
          )}

          {/* Lembar proyek aktif */}
          <motion.div
            ref={activeSheetRef}
            key={project.slug}
            initial={isNextSliding ? { x: "100%" } : false}
            animate={{
              x: "0%",
              transition: { duration: 0.38, ease: [0.76, 0, 0.24, 1] },
            }}
            onAnimationComplete={() => {
              if (isNextSliding) {
                setPrevSnapshot(null);
                setIsNextSliding(false);
              }
            }}
            className={
              isNextSliding
                ? "fixed inset-0 z-20 overflow-y-auto overflow-x-clip border-l-4 border-primary bg-background"
                : "fixed inset-0 z-20 overflow-y-auto overflow-x-clip bg-background"
            }
          >
            <ProjectDetailView
              project={project}
              isModal
              disableSharedLayout={isNextSliding}
              onClose={closeProjectModal}
              onSelectNext={handleSelectNext}
            />
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
