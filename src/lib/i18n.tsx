"use client";

import * as React from "react";
import type { LocalizedText } from "@/data/profile";

export type Locale = "id" | "en";

const STORAGE_KEY = "portfolio-locale";

export const UI_DICTIONARY = {
  id: {
    hero: {
      sheetMetaDesktop: "SHEET 00 / TITLE PLATE",
      sheetMetaMobile: "SHEET 00 / TITLE",
      openToWork: "OPEN TO WORK",
      menuLabel: "MENU",
      scrollStampAria: "Gulir ke bagian Di Balik Kode",
    },
    about: {
      pill: "01 // DI BALIK KODE",
      meta: "PROFIL & REKAM JEJAK",
      metaMobile: "PROFIL",
      ctaCv: "LIHAT CV LENGKAP",
      expKicker: "PENGALAMAN",
      locKicker: "LOKASI",
      craftStatusTag: "PRODUCTION",
    },
    works: {
      pill: "02 // PRODUK & SISTEM",
      heading: "Eksplorasi & Proyek Unggulan",
      count: "04 ARSIP PROYEK",
      viewDetail: "LIHAT DETAIL",
      liveDemo: "LIVE DEMO",
      preview: "PREVIEW",
    },
    toolkit: {
      pill: "03 // TOOLKIT & STACK",
      heading: "Teknologi yang Saya Gunakan",
      cornerSticker: "FULLSTACK READY • 17 TOOLS",
      windowTitle: "TOOLKIT // STACK_WALL.TSX",
      legendFrontend: "FRONTEND",
      legendBackend: "BACKEND & DB",
      legendTools: "TOOLS",
      summaryFrontend: "Frontend & UI",
      summaryBackend: "Backend & Database",
      summaryTools: "Arsitektur & Tools",
    },
    contact: {
      pill: "04 // MARI BERKOLABORASI",
      copy: "SALIN",
      copied: "TERSALIN!",
      downloadCv: "UNDUH CV",
      copyToast: "Email disalin ke clipboard!",
    },
    controls: {
      themesTitle: "PRESET TEMA",
      themeChanged: "Tema aktif",
      darkActive: "Dark Mode aktif",
      lightActive: "Light Mode aktif",
      langAria: "Ganti bahasa",
      themeAria: "Pilih preset warna tema",
      darkToggleAria: "Ganti mode gelap atau terang",
      menuAria: "Buka navigasi menu",
      menuSoonToast: "Menu Overlay (SHEET 99) akan dihubungkan pada Fase 3.",
    },
    errors: {
      notFoundBadge: "HALAMAN TIDAK DITEMUKAN",
      notFoundCode: "ROUTE_STATUS: MISSING_SHEET",
      backHome: "KEMBALI KE BERANDA",
      openMenu: "BUKA MENU",
      systemErrorBadge: "TERJADI KESALAHAN SISTEM",
      systemErrorCode: "ERR_CODE: UNEXPECTED_RUNTIME_FAULT",
      tryAgain: "COBA LAGI",
    },
  },
  en: {
    hero: {
      sheetMetaDesktop: "SHEET 00 / TITLE PLATE",
      sheetMetaMobile: "SHEET 00 / TITLE",
      openToWork: "OPEN TO WORK",
      menuLabel: "MENU",
      scrollStampAria: "Scroll to Behind the Code section",
    },
    about: {
      pill: "01 // BEHIND THE CODE",
      meta: "PROFILE & TRACK RECORD",
      metaMobile: "PROFILE",
      ctaCv: "VIEW FULL CV",
      expKicker: "EXPERIENCE",
      locKicker: "LOCATION",
      craftStatusTag: "PRODUCTION",
    },
    works: {
      pill: "02 // PRODUCTS & SYSTEMS",
      heading: "Featured Explorations & Builds",
      count: "04 PROJECT ARCHIVES",
      viewDetail: "VIEW DETAILS",
      liveDemo: "LIVE DEMO",
      preview: "PREVIEW",
    },
    toolkit: {
      pill: "03 // TOOLKIT & STACK",
      heading: "Technologies I Build With",
      cornerSticker: "FULLSTACK READY • 17 TOOLS",
      windowTitle: "TOOLKIT // STACK_WALL.TSX",
      legendFrontend: "FRONTEND",
      legendBackend: "BACKEND & DB",
      legendTools: "TOOLS",
      summaryFrontend: "Frontend & UI",
      summaryBackend: "Backend & Database",
      summaryTools: "Architecture & Tools",
    },
    contact: {
      pill: "04 // LET'S COLLABORATE",
      copy: "COPY",
      copied: "COPIED!",
      downloadCv: "DOWNLOAD CV",
      copyToast: "Email copied to clipboard!",
    },
    controls: {
      themesTitle: "COLOR PRESETS",
      themeChanged: "Active theme",
      darkActive: "Dark Mode enabled",
      lightActive: "Light Mode enabled",
      langAria: "Switch language",
      themeAria: "Select color theme preset",
      darkToggleAria: "Toggle dark or light mode",
      menuAria: "Open navigation menu",
      menuSoonToast: "Menu Overlay (SHEET 99) will be wired in Phase 3.",
    },
    errors: {
      notFoundBadge: "PAGE NOT FOUND",
      notFoundCode: "ROUTE_STATUS: MISSING_SHEET",
      backHome: "BACK TO HOME",
      openMenu: "OPEN MENU",
      systemErrorBadge: "SYSTEM ERROR OCCURRED",
      systemErrorCode: "ERR_CODE: UNEXPECTED_RUNTIME_FAULT",
      tryAgain: "TRY AGAIN",
    },
  },
} as const;

export type UiDictionary = (typeof UI_DICTIONARY)["id"];

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  dict: (typeof UI_DICTIONARY)[Locale];
  t: (text: LocalizedText | string | undefined | null) => string;
}

const LanguageContext = React.createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<Locale>("id");

  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "id" || saved === "en") {
        setLocaleState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLocale = React.useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleLocale = React.useCallback(() => {
    setLocale(locale === "id" ? "en" : "id");
  }, [locale, setLocale]);

  const t = React.useCallback(
    (text: LocalizedText | string | undefined | null): string => {
      if (!text) return "";
      if (typeof text === "string") return text;
      const localized = text[locale]?.trim();
      return localized || text.id || text.en || "";
    },
    [locale]
  );

  const value = React.useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      dict: UI_DICTIONARY[locale],
      t,
    }),
    [locale, setLocale, toggleLocale, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = React.useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
