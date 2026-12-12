"use client";

import * as React from "react";
import { Moon, Palette, Sparkles, Sun } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { toast } from "@/components/ui/sonner";
import {
  DEFAULT_THEME,
  THEME_PRESETS,
  type ThemePresetId,
} from "@/lib/themes";

const SHADOW_STEPS = [
  { label: "brutal-sm", px: "2px", cls: "shadow-brutal-sm" },
  { label: "brutal-pill", px: "3px", cls: "shadow-brutal-pill" },
  { label: "brutal", px: "4px", cls: "shadow-brutal" },
  { label: "brutal-lg", px: "6px", cls: "shadow-brutal-lg" },
  { label: "brutal-xl", px: "8px", cls: "shadow-brutal-xl" },
  { label: "brutal-board", px: "10px", cls: "shadow-brutal-board" },
  { label: "brutal-2xl", px: "12px", cls: "shadow-brutal-2xl" },
];

const PATTERN_SAMPLES = [
  { name: ".bg-pattern-dot", desc: "18px / 1.2px — STACK_WALL", cls: "bg-background bg-pattern-dot" },
  { name: ".bg-pattern-milimeter", desc: "80px + 20px — WORKS", cls: "bg-background bg-pattern-milimeter" },
  { name: ".bg-pattern-hatch", desc: "10px / 45° — CONTACT", cls: "bg-primary text-primary-foreground bg-pattern-hatch" },
  { name: ".bg-pattern-graph", desc: "36px — Alternatif", cls: "bg-background bg-pattern-graph" },
  { name: ".bg-pattern-crosshair", desc: "28px — Alternatif", cls: "bg-background bg-pattern-crosshair" },
];

export function FoundationPreview() {
  const [theme, setTheme] = React.useState<ThemePresetId>(DEFAULT_THEME);
  const [isDark, setIsDark] = React.useState(false);

  React.useEffect(() => {
    const root = document.documentElement;
    const activeTheme = (root.getAttribute("data-theme") ||
      DEFAULT_THEME) as ThemePresetId;
    setTheme(activeTheme);
    setIsDark(root.classList.contains("dark"));
  }, []);

  const applyTheme = (next: ThemePresetId) => {
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
    setTheme(next);
    const meta = THEME_PRESETS.find((t) => t.id === next);
    toast.success(`Tema aktif: ${meta?.label ?? next}`);
  };

  const toggleDark = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle("dark", nextDark);
    localStorage.setItem("portfolio-mode", nextDark ? "dark" : "light");
    setIsDark(nextDark);
    toast.info(nextDark ? "Dark Mode aktif" : "Light Mode aktif");
  };

  return (
    <main className="min-h-screen bg-background bg-pattern-milimeter px-6 py-12 md:px-14">
      <div className="mx-auto max-w-6xl space-y-10">
        {/* Header Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-2 border-border bg-card p-6 shadow-brutal-xl">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="font-mono shadow-brutal-pill">
                FASE 1 // FOUNDATION READY
              </Badge>
              <Badge variant="secondary" className="font-mono">
                PUNCH UI LIVE REGISTRY
              </Badge>
            </div>
            <h1 className="text-3xl font-black tracking-tight md:text-4xl">
              Portfolio — Alifudin Nuryansyah Putra
            </h1>
            <p className="font-mono text-xs text-muted-foreground">
              NEXT.JS 15 • REACT 19 • TAILWIND CSS v3.4.17 • SPACE GROTESK &amp;
              JETBRAINS MONO
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="secondary" className="font-mono">
                  <Palette className="h-4 w-4" strokeWidth={2.5} />
                  <span>6 THEMES</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-64 space-y-2 p-3">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Pilih Preset Tema
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  {THEME_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyTheme(preset.id)}
                      className={`flex items-center justify-between border-2 border-border px-3 py-2 text-left text-xs font-bold transition-all ${
                        theme === preset.id
                          ? "bg-secondary text-secondary-foreground shadow-brutal-sm"
                          : "bg-card text-card-foreground hover:bg-muted"
                      }`}
                    >
                      <span>{preset.label}</span>
                      <span className="flex items-center gap-1">
                        <span
                          className="h-3.5 w-3.5 border-2 border-border"
                          style={{ backgroundColor: preset.primary }}
                        />
                        <span
                          className="h-3.5 w-3.5 border-2 border-border"
                          style={{ backgroundColor: preset.secondary }}
                        />
                      </span>
                    </button>
                  ))}
                </div>
              </PopoverContent>
            </Popover>

            <Button variant="outline" onClick={toggleDark} className="font-mono">
              {isDark ? (
                <Sun className="h-4 w-4" strokeWidth={2.5} />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={2.5} />
              )}
              <span>{isDark ? "LIGHT" : "DARK"}</span>
            </Button>

            <Button
              onClick={() =>
                toast.success("Punch UI Registry terpasang & siap dipakai!")
              }
            >
              <Sparkles className="h-4 w-4" strokeWidth={2.5} />
              <span>Test Toast</span>
            </Button>
          </div>
        </header>

        {/* Keycaps & Brand Colors */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-4 border-2 border-border bg-card p-6 shadow-brutal-lg">
            <h2 className="font-mono text-xs font-black uppercase tracking-widest text-muted-foreground">
              01 // Komponen Punch UI &amp; Keycaps
            </h2>
            <div className="flex flex-wrap items-center gap-2.5">
              <Button size="sm">Primary</Button>
              <Button size="sm" variant="secondary">
                Secondary
              </Button>
              <Button size="sm" variant="success">
                Success
              </Button>
              <Button size="sm" variant="info">
                Info
              </Button>
              <Button size="sm" variant="destructive">
                500 Error
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <KbdGroup>
                <Kbd variant="secondary">M</Kbd>
                <span className="font-mono text-xs">MENU</span>
              </KbdGroup>
              <KbdGroup>
                <Kbd>D</Kbd>
                <span className="font-mono text-xs">DARK</span>
              </KbdGroup>
              <KbdGroup>
                <Kbd variant="primary">T</Kbd>
                <span className="font-mono text-xs">THEMES</span>
              </KbdGroup>
              <KbdGroup>
                <Kbd variant="muted">ESC</Kbd>
                <span className="font-mono text-xs">TUTUP</span>
              </KbdGroup>
            </div>
          </div>

          <div className="space-y-4 border-2 border-border bg-dark-surface p-6 text-white shadow-brutal-lg">
            <h2 className="font-mono text-xs font-black uppercase tracking-widest text-primary">
              02 // Dark Surface &amp; Brand Accents
            </h2>
            <p className="font-mono text-sm leading-relaxed text-neutral-200">
              <span className="text-secondary">const</span> status = &#123;{" "}
              peran: <span className="text-success">&quot;Fullstack Developer&quot;</span>,
              fase: <span className="text-info">1</span> &#125;;
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="border-2 border-white bg-brand-github px-3 py-1 font-mono text-xs font-bold text-white">
                GITHUB
              </span>
              <span className="border-2 border-white bg-brand-linkedin px-3 py-1 font-mono text-xs font-bold text-white">
                LINKEDIN
              </span>
              <span className="border-2 border-white bg-brand-whatsapp px-3 py-1 font-mono text-xs font-bold text-black">
                WHATSAPP
              </span>
            </div>
          </div>
        </section>

        {/* 5 Background Patterns */}
        <section className="space-y-4 border-2 border-border bg-card p-6 shadow-brutal-board">
          <h2 className="font-mono text-xs font-black uppercase tracking-widest text-muted-foreground">
            03 // 5 Utility Background Patterns (Wonder 1:1)
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PATTERN_SAMPLES.map((item) => (
              <div
                key={item.name}
                className={`flex h-28 flex-col justify-between border-2 border-border p-3 ${item.cls}`}
              >
                <span className="w-fit border-2 border-border bg-card px-1.5 py-0.5 font-mono text-[10px] font-bold text-card-foreground">
                  {item.name}
                </span>
                <span className="w-fit bg-card/90 px-1.5 py-0.5 font-mono text-[10px] font-medium text-card-foreground">
                  {item.desc}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Shadow Ladder */}
        <section className="space-y-4 border-2 border-border bg-card p-6 shadow-brutal-2xl">
          <h2 className="font-mono text-xs font-black uppercase tracking-widest text-muted-foreground">
            04 // Tangga Hard Offset Shadow (Punch UI + Wonder 1:1)
          </h2>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4 lg:grid-cols-7">
            {SHADOW_STEPS.map((s) => (
              <div
                key={s.label}
                className={`flex h-20 flex-col items-center justify-center border-2 border-border bg-background p-2 text-center ${s.cls}`}
              >
                <span className="font-mono text-xs font-black">{s.px}</span>
                <span className="font-mono text-[10px] text-muted-foreground">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
