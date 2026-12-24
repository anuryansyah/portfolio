"use client";

import * as React from "react";
import { LayoutGroup } from "framer-motion";
import { ConsoleGreeting } from "@/components/controls/console-greeting";
import { GlobalShortcuts } from "@/components/controls/global-shortcuts";
import { CreativeMenuOverlay } from "@/components/overlays/creative-menu-overlay";
import { ProjectDetailModal } from "@/components/overlays/project-detail-modal";
import { TechStackOverlay } from "@/components/overlays/tech-stack-overlay";
import { PreloaderScreen } from "@/components/preloader/preloader-screen";
import type { ProjectItem } from "@/data/projects";
import { LanguageProvider } from "@/lib/i18n";
import { OverlayProvider } from "@/lib/overlay-context";
import { ProjectsProvider } from "@/lib/projects-context";
import { ThemeProvider } from "@/lib/theme-context";

export function AppProviders({
  projects,
  children,
}: {
  projects: ProjectItem[];
  children: React.ReactNode;
}) {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <ProjectsProvider projects={projects}>
          <OverlayProvider>
            <LayoutGroup>
              <PreloaderScreen />
              <ConsoleGreeting />
              <GlobalShortcuts />
              {children}
              <CreativeMenuOverlay />
              <TechStackOverlay />
              <ProjectDetailModal />
            </LayoutGroup>
          </OverlayProvider>
        </ProjectsProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}
