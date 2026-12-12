"use client";

import * as React from "react";
import { LayoutGroup } from "framer-motion";
import { GlobalShortcuts } from "@/components/controls/global-shortcuts";
import { CreativeMenuOverlay } from "@/components/overlays/creative-menu-overlay";
import { ProjectDetailModal } from "@/components/overlays/project-detail-modal";
import { TechStackOverlay } from "@/components/overlays/tech-stack-overlay";
import { PreloaderScreen } from "@/components/preloader/preloader-screen";
import { LanguageProvider } from "@/lib/i18n";
import { OverlayProvider } from "@/lib/overlay-context";
import { ThemeProvider } from "@/lib/theme-context";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <OverlayProvider>
          <LayoutGroup>
            <PreloaderScreen />
            <GlobalShortcuts />
            {children}
            <CreativeMenuOverlay />
            <TechStackOverlay />
            <ProjectDetailModal />
          </LayoutGroup>
        </OverlayProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}
