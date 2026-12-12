"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { toast } from "@/components/ui/sonner";
import { useLanguage } from "@/lib/i18n";
import { MOTION_CONFIG } from "@/lib/motion-config";
import { useOverlay } from "@/lib/overlay-context";
import { useTheme } from "@/lib/theme-context";

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (target.isContentEditable) return true;
  return Boolean(target.closest("[contenteditable='true']"));
}

/**
 * Global Keyboard Shortcuts:
 * - M   -> Toggle Fullsize Creative Menu Overlay (SHEET 99)
 * - D   -> Toggle Dark / Light Mode (dengan Outward Square Wipe)
 * - T   -> Cycle 6 Punch UI Themes (dengan Outward Square Wipe + toast)
 * - ESC -> Tutup Modal / Overlay aktif
 *
 * Otomatis mengabaikan input/textarea/select/contenteditable & halaman /admin.
 */
export function GlobalShortcuts() {
  const pathname = usePathname();
  const {
    menuOpen,
    activeSkillSlug,
    activeProjectSlug,
    toggleMenu,
    closeAllOverlays,
  } = useOverlay();
  const { toggleDarkMode, cycleTheme } = useTheme();
  const { locale, setLocale } = useLanguage();

  React.useEffect(() => {
    if (!MOTION_CONFIG.keyboardShortcuts) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
      if (isEditableElement(event.target)) return;

      // Jangan ganggu pengetikan di CMS /admin
      if (pathname?.startsWith("/admin")) return;

      const key = event.key.toLowerCase();

      if (key === "escape") {
        if (menuOpen || activeSkillSlug || activeProjectSlug) {
          event.preventDefault();
          closeAllOverlays();
        }
        return;
      }

      if (key === "m") {
        event.preventDefault();
        toggleMenu();
        return;
      }

      if (key === "d") {
        event.preventDefault();
        toggleDarkMode();
        return;
      }

      if (key === "t") {
        event.preventDefault();
        cycleTheme();
        return;
      }

      if (key === "l") {
        event.preventDefault();
        const nextLocale = locale === "id" ? "en" : "id";
        setLocale(nextLocale);
        toast.info(
          nextLocale === "en"
            ? "Language: English (EN)"
            : "Bahasa: Indonesia (ID)",
          { duration: 1400 }
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    pathname,
    menuOpen,
    activeSkillSlug,
    activeProjectSlug,
    toggleMenu,
    closeAllOverlays,
    toggleDarkMode,
    cycleTheme,
    locale,
    setLocale,
  ]);

  return null;
}
