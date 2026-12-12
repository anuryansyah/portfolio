"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  MessageCircle,
  X,
} from "lucide-react";
import { DarkModeSquareWipeButton } from "@/components/controls/dark-mode-button";
import { LangToggle } from "@/components/controls/lang-toggle";
import { ThemePopover6 } from "@/components/controls/theme-popover-6";
import { PROFILE_DATA } from "@/data/profile";
import { useLanguage } from "@/lib/i18n";
import { useOverlay } from "@/lib/overlay-context";
import { cn } from "@/lib/utils";

interface MenuNavItem {
  num: string;
  sectionId: string;
  titleId: string;
  titleEn: string;
  subId: string;
  subEn: string;
  surface: string;
  rotate: number;
  widthClass: string;
}

const MENU_ITEMS: MenuNavItem[] = [
  {
    num: "01",
    sectionId: "about",
    titleId: "DI BALIK KODE",
    titleEn: "BEHIND THE CODE",
    subId: "Profil, pengalaman 3+ tahun, & CRAFT.TS",
    subEn: "Profile, 3+ years experience, & CRAFT.TS",
    surface: "bg-secondary text-secondary-foreground",
    rotate: -2,
    widthClass: "lg:w-[700px]",
  },
  {
    num: "02",
    sectionId: "works",
    titleId: "PRODUK & SISTEM",
    titleEn: "PRODUCTS & SYSTEMS",
    subId: "04 arsip proyek & studi kasus unggulan",
    subEn: "04 project archives & featured case studies",
    surface: "bg-primary text-primary-foreground",
    rotate: 1,
    widthClass: "lg:w-[760px]",
  },
  {
    num: "03",
    sectionId: "toolkit",
    titleId: "TOOLKIT & STACK",
    titleEn: "TOOLKIT & STACK",
    subId: "17 teknologi Frontend, Backend, & Tools",
    subEn: "17 Frontend, Backend, & Architecture tools",
    surface: "bg-info text-info-foreground",
    rotate: -1,
    widthClass: "lg:w-[710px]",
  },
  {
    num: "04",
    sectionId: "contact",
    titleId: "MARI BERKOLABORASI",
    titleEn: "LET'S COLLABORATE",
    subId: "Email satu klik, GitHub, LinkedIn, & CV",
    subEn: "One-click email, GitHub, LinkedIn, & CV",
    surface: "bg-success text-success-foreground",
    rotate: 2,
    widthClass: "lg:w-[730px]",
  },
];

export function CreativeMenuOverlay() {
  const { menuOpen, closeMenu } = useOverlay();
  const { locale, dict } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const [activeNum, setActiveNum] = React.useState<string | null>(null);
  const [hoveredNum, setHoveredNum] = React.useState<string | null>(null);

  // Deteksi section yang sedang aktif di viewport saat Menu 99 dibuka
  React.useEffect(() => {
    if (!menuOpen) {
      setHoveredNum(null);
      return;
    }

    if (pathname?.startsWith("/projects/")) {
      setActiveNum("02");
    } else if (pathname === "/") {
      const viewportMid = window.innerHeight * 0.45;
      let detected: string | null = null;
      for (const item of MENU_ITEMS) {
        const el = document.getElementById(item.sectionId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportMid && rect.bottom > viewportMid * 0.35) {
          detected = item.num;
        }
      }
      setActiveNum(detected);
    } else {
      setActiveNum(null);
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen, pathname]);

  const handleNavigate = (sectionId: string) => {
    closeMenu();
    if (pathname === "/") {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 120);
      return;
    }
    router.push(`/#${sectionId}`);
  };

  const socialChips = [
    {
      label: "GitHub",
      href: PROFILE_DATA.githubUrl,
      icon: Github,
      style: "bg-brand-github text-white",
    },
    {
      label: "LinkedIn",
      href: PROFILE_DATA.linkedinUrl,
      icon: Linkedin,
      style: "bg-brand-linkedin text-white",
    },
    {
      label: "WhatsApp",
      href: PROFILE_DATA.whatsappUrl,
      icon: MessageCircle,
      style: "bg-brand-whatsapp text-black",
    },
    {
      label: "CV",
      href: PROFILE_DATA.cvPdfUrl,
      icon: Download,
      style: "bg-primary text-primary-foreground",
    },
  ];

  const keymapRows = [
    { key: "[M]", label: "MENU" },
    { key: "[D]", label: "DARK MODE" },
    { key: "[T]", label: "THEMES" },
    { key: "[L]", label: "ID / EN" },
    { key: "[ESC]", label: locale === "en" ? "CLOSE" : "TUTUP" },
  ];

  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          key="creative-menu-99"
          role="dialog"
          aria-modal="true"
          aria-label="SHEET 99 Navigation Menu"
          initial={{ x: "100%" }}
          animate={{
            x: "0%",
            transition: { duration: 0.44, ease: [0.76, 0, 0.24, 1] },
          }}
          exit={{
            x: "100%",
            transition: { duration: 0.44, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 flex h-[100dvh] w-full flex-col justify-between overflow-y-auto overflow-x-clip border-l-4 border-primary bg-background text-foreground"
        >
          {/* Watermark 99 */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed left-[-10px] top-[90px] select-none opacity-5 dark:opacity-[0.06] lg:left-[140px] lg:top-[60px]"
          >
            <span className="font-sans text-[220px] font-black leading-[0.85] tracking-[-0.06em] text-foreground lg:text-[420px]">
              99
            </span>
          </div>

          {/* ================= TOP BAR ================= */}
          <div className="relative z-20 flex w-full shrink-0 items-center justify-between px-5 pb-2 pt-6 lg:items-start lg:px-8 lg:pt-7">
            <div className="flex items-start gap-2 lg:gap-3">
              <div className="size-[18px] shrink-0 border-l-2 border-t-2 border-border lg:size-[22px]" />
              <span className="pt-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.13em] text-muted-foreground lg:pt-1 lg:text-[11px] lg:tracking-[0.14em]">
                <span className="sm:hidden">SHEET 99</span>
                <span className="hidden sm:inline">SHEET 99 / NAVIGATION</span>
              </span>
            </div>

            {/* 4 Uniform-Height Controls (ID|EN, Palette, Dark/Light, ESC ×) */}
            <div className="flex items-start gap-3 lg:gap-4">
              <div className="flex items-center gap-2 lg:gap-3">
                <LangToggle size="bar" className="h-[34px] lg:h-[38px]" />
                <ThemePopover6 size="bar" className="h-[34px] lg:h-[38px]" />
                <DarkModeSquareWipeButton
                  size="bar"
                  className="size-[34px] lg:size-[38px]"
                />
                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label={locale === "en" ? "Close menu" : "Tutup menu"}
                  className="inline-flex h-[34px] cursor-pointer items-center gap-1.5 border-2 border-border bg-secondary px-2.5 font-mono text-[10px] font-black uppercase leading-none text-secondary-foreground shadow-brutal-pill transition-all hover:brightness-95 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:h-[38px] lg:gap-2 lg:px-[15px] lg:text-xs"
                >
                  <span>ESC</span>
                  <X className="size-3.5 lg:size-4" strokeWidth={2.75} />
                </button>
              </div>
              <div className="hidden size-[22px] shrink-0 border-r-2 border-t-2 border-border lg:block" />
            </div>
          </div>

          {/* ================= CENTER TILTED STACK ================= */}
          <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center px-5 py-6 lg:px-16 lg:py-4">
            <nav
              aria-label="Primary sections"
              className="relative z-10 flex w-full max-w-[760px] flex-col items-center gap-4 lg:gap-5"
            >
              {MENU_ITEMS.map((item, idx) => {
                const isActive = activeNum === item.num;
                const isHovered = hoveredNum === item.num;
                const title = locale === "en" ? item.titleEn : item.titleId;
                const sub = locale === "en" ? item.subEn : item.subId;

                return (
                  <motion.button
                    key={item.num}
                    type="button"
                    onClick={() => handleNavigate(item.sectionId)}
                    onMouseEnter={() => setHoveredNum(item.num)}
                    onMouseLeave={() => setHoveredNum(null)}
                    onFocus={() => setHoveredNum(item.num)}
                    onBlur={() => setHoveredNum(null)}
                    initial={{
                      opacity: 0,
                      x: -22,
                      y: -24,
                      scale: 1.05,
                      rotate: item.rotate,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      y: 0,
                      scale: 1,
                      rotate: isHovered ? 0 : item.rotate,
                      transition: {
                        opacity: { duration: 0.28, delay: 0.24 + idx * 0.085 },
                        x: {
                          duration: 0.36,
                          delay: 0.24 + idx * 0.085,
                          ease: [0.22, 1, 0.36, 1],
                        },
                        y: {
                          duration: 0.36,
                          delay: 0.24 + idx * 0.085,
                          ease: [0.22, 1, 0.36, 1],
                        },
                        scale: {
                          duration: 0.34,
                          delay: 0.24 + idx * 0.085,
                          ease: [0.22, 1, 0.36, 1],
                        },
                        rotate: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
                      },
                    }}
                    className={cn(
                      "group relative flex w-full cursor-pointer items-center justify-between border-2 border-border p-4 text-left shadow-[5px_5px_0px_var(--border)] transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:px-8 lg:py-[22px] lg:shadow-brutal-xl",
                      "active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
                      item.surface,
                      item.widthClass
                    )}
                  >
                    {/* ACTIVE Tag — hanya tampil di section yang sedang aktif */}
                    {isActive && (
                      <span className="pointer-events-none absolute -top-3 right-4 z-20 -rotate-2 border-2 border-border bg-foreground px-2 py-0.5 font-mono text-[9px] font-black uppercase tracking-[0.1em] text-card dark:bg-background dark:text-foreground lg:-top-3.5 lg:right-[88px] lg:px-2.5 lg:py-[3px] lg:text-[10px]">
                        ACTIVE
                      </span>
                    )}

                    {/* Plaque Left */}
                    <div className="flex items-center gap-3.5 lg:gap-[22px]">
                      <span className="flex size-10 shrink-0 items-center justify-center border-2 border-border bg-card font-mono text-sm font-black text-foreground shadow-brutal-sm lg:size-12 lg:text-base">
                        {item.num}
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span className="font-sans text-xl font-black uppercase leading-none tracking-[-0.02em] sm:text-2xl lg:text-[32px]">
                          {title}
                        </span>
                        <span className="font-sans text-[11px] font-bold opacity-80 lg:text-[13px]">
                          {sub}
                        </span>
                      </div>
                    </div>

                    {/* Circular Arrow Button */}
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-border bg-card text-foreground shadow-brutal-sm transition-transform group-hover:rotate-12 lg:size-[46px] lg:shadow-brutal-pill">
                      <ArrowUpRight
                        className="size-4 lg:size-5"
                        strokeWidth={2.75}
                      />
                    </span>
                  </motion.button>
                );
              })}
            </nav>

            {/* Desktop Background Keymap Legend (hidden on Mobile & Tablet portrait) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-9 right-12 hidden flex-col items-start gap-2 opacity-35 lg:flex"
            >
              <span className="border-b-2 border-foreground pb-1 font-mono text-[10px] font-black uppercase tracking-[0.18em] text-foreground">
                KEYMAP // 05
              </span>
              {keymapRows.map((row) => (
                <div key={row.key} className="flex items-center gap-2.5">
                  <span className="w-[42px] font-mono text-xs font-black text-foreground">
                    {row.key}
                  </span>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-foreground">
                    {row.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ================= BOTTOM BAR ================= */}
          <div className="relative z-20 flex w-full shrink-0 flex-col items-center justify-between gap-4 px-5 pb-6 pt-2 lg:flex-row lg:items-end lg:px-8 lg:pb-7">
            {/* Bottom Left Status */}
            <div className="hidden items-end gap-3 lg:flex">
              <div className="size-[22px] shrink-0 border-b-2 border-l-2 border-border" />
              <div className="flex items-center gap-[7px] pb-1">
                <span className="block size-[7px] rounded-full bg-success" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  {dict.hero.openToWork}
                </span>
              </div>
            </div>

            {/* Bottom Center 4 Brand Social Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 lg:gap-2.5">
              {socialChips.map((chip) => {
                const Icon = chip.icon;
                return (
                  <a
                    key={chip.label}
                    href={chip.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex items-center gap-1.5 border-2 border-border px-3 py-[7px] font-sans text-[11px] font-black uppercase shadow-brutal-pill transition-all hover:brightness-95 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                      chip.style
                    )}
                  >
                    <Icon className="size-3.5 shrink-0" strokeWidth={2.5} />
                    <span>{chip.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Bottom Right Email */}
            <div className="hidden items-end gap-3 lg:flex">
              <span className="pb-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                {PROFILE_DATA.email}
              </span>
              <div className="size-[22px] shrink-0 border-b-2 border-r-2 border-border" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
