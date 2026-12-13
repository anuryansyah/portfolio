"use client";

import * as React from "react";

interface OverlayContextValue {
  menuOpen: boolean;
  openMenu: () => void;
  closeMenu: () => void;
  toggleMenu: () => void;
  activeSkillSlug: string | null;
  openSkillOverlay: (slug: string) => void;
  closeSkillOverlay: () => void;
  activeProjectSlug: string | null;
  openProjectModal: (slug: string) => void;
  replaceProjectModal: (slug: string) => void;
  closeProjectModal: () => void;
  closeAllOverlays: () => void;
  preloaderDone: boolean;
  markPreloaderDone: () => void;
}

const OverlayContext = React.createContext<OverlayContextValue | null>(null);

export function OverlayProvider({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [activeSkillSlug, setActiveSkillSlug] = React.useState<string | null>(
    null
  );
  const [activeProjectSlug, setActiveProjectSlug] = React.useState<
    string | null
  >(null);
  const [preloaderDone, setPreloaderDone] = React.useState(false);
  const pushedUrlRef = React.useRef(false);

  const markPreloaderDone = React.useCallback(() => {
    setPreloaderDone(true);
  }, []);

  // Sinkronisasi tombol Back/Forward browser saat modal proyek terbuka
  React.useEffect(() => {
    const handlePopState = () => {
      if (pushedUrlRef.current) {
        pushedUrlRef.current = false;
        setActiveProjectSlug(null);
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const closeProjectModal = React.useCallback(() => {
    setActiveProjectSlug(null);
    if (typeof window !== "undefined" && pushedUrlRef.current) {
      pushedUrlRef.current = false;
      window.history.back();
    }
  }, []);

  const openMenu = React.useCallback(() => {
    setActiveSkillSlug(null);
    if (pushedUrlRef.current) {
      closeProjectModal();
    } else {
      setActiveProjectSlug(null);
    }
    setMenuOpen(true);
  }, [closeProjectModal]);

  const closeMenu = React.useCallback(() => {
    setMenuOpen(false);
  }, []);

  const toggleMenu = React.useCallback(() => {
    setActiveSkillSlug(null);
    if (pushedUrlRef.current) {
      closeProjectModal();
    } else {
      setActiveProjectSlug(null);
    }
    setMenuOpen((prev) => !prev);
  }, [closeProjectModal]);

  const openSkillOverlay = React.useCallback((slug: string) => {
    setMenuOpen(false);
    setActiveSkillSlug(slug);
  }, []);

  const closeSkillOverlay = React.useCallback(() => {
    setActiveSkillSlug(null);
  }, []);

  const openProjectModal = React.useCallback((slug: string) => {
    setMenuOpen(false);
    setActiveSkillSlug(null);
    setActiveProjectSlug(slug);
    if (typeof window !== "undefined") {
      if (!pushedUrlRef.current) {
        window.history.pushState({ projectModal: slug }, "", `/projects/${slug}`);
        pushedUrlRef.current = true;
      } else {
        window.history.replaceState(
          { projectModal: slug },
          "",
          `/projects/${slug}`
        );
      }
    }
  }, []);

  const replaceProjectModal = React.useCallback((slug: string) => {
    setActiveProjectSlug(slug);
    if (typeof window !== "undefined" && pushedUrlRef.current) {
      window.history.replaceState(
        { projectModal: slug },
        "",
        `/projects/${slug}`
      );
    }
  }, []);

  const closeAllOverlays = React.useCallback(() => {
    setMenuOpen(false);
    setActiveSkillSlug(null);
    if (activeProjectSlug) {
      closeProjectModal();
    }
  }, [activeProjectSlug, closeProjectModal]);

  const value = React.useMemo<OverlayContextValue>(
    () => ({
      menuOpen,
      openMenu,
      closeMenu,
      toggleMenu,
      activeSkillSlug,
      openSkillOverlay,
      closeSkillOverlay,
      activeProjectSlug,
      openProjectModal,
      replaceProjectModal,
      closeProjectModal,
      closeAllOverlays,
      preloaderDone,
      markPreloaderDone,
    }),
    [
      menuOpen,
      openMenu,
      closeMenu,
      toggleMenu,
      activeSkillSlug,
      openSkillOverlay,
      closeSkillOverlay,
      activeProjectSlug,
      openProjectModal,
      replaceProjectModal,
      closeProjectModal,
      closeAllOverlays,
      preloaderDone,
      markPreloaderDone,
    ]
  );

  return (
    <OverlayContext.Provider value={value}>{children}</OverlayContext.Provider>
  );
}

export function useOverlay(): OverlayContextValue {
  const ctx = React.useContext(OverlayContext);
  if (!ctx) {
    throw new Error("useOverlay must be used within OverlayProvider");
  }
  return ctx;
}
