"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw, Terminal } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";
import { useLanguage } from "@/lib/i18n";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function SystemErrorPage({ error, reset }: ErrorPageProps) {
  const { dict, locale } = useLanguage();

  React.useEffect(() => {
    console.error("Application error boundary caught:", error);
  }, [error]);

  return (
    <main className="relative flex min-h-screen w-full flex-col justify-between overflow-clip bg-background text-foreground">
      {/* Top Crop Marks Bar */}
      <div className="relative z-10 flex w-full items-start justify-between px-5 pt-6 md:px-8 md:pt-7">
        <div className="flex items-start gap-2.5 md:gap-3">
          <div className="size-[18px] shrink-0 border-l-2 border-t-2 border-border md:size-[22px]" />
          <span className="pt-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground md:pt-1 md:text-[11px]">
            SHEET 500 / SYSTEM ERROR
          </span>
        </div>
        <div className="flex items-start gap-2.5 md:gap-3">
          <span className="pt-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-destructive md:pt-1 md:text-[11px]">
            HTTP 500
          </span>
          <div className="size-[18px] shrink-0 border-r-2 border-t-2 border-border md:size-[22px]" />
        </div>
      </div>

      {/* Center Stage */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6 px-6 py-12 text-center md:px-16">
        {/* Watermark 500 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute select-none opacity-5 dark:opacity-[0.06]"
        >
          <span className="font-sans text-[220px] font-black leading-[0.85] tracking-[-0.06em] text-foreground md:text-[360px] lg:text-[420px]">
            500
          </span>
        </div>

        <div className="relative z-10 flex flex-col items-center gap-4">
          <span className="font-sans text-[88px] font-black leading-[0.9] tracking-[-0.05em] text-foreground md:text-[132px]">
            500
          </span>
          <div className="-rotate-[1.5deg] border-2 border-border bg-destructive px-5 py-2 text-destructive-foreground shadow-brutal-lg md:px-7 md:py-2.5">
            <h1 className="font-sans text-lg font-black uppercase leading-snug tracking-[-0.01em] md:text-2xl">
              {dict.errors.systemErrorBadge}
            </h1>
          </div>
        </div>

        <p className="relative z-10 max-w-[540px] font-sans text-sm font-medium leading-[1.6] text-muted-foreground md:text-base">
          {locale === "en"
            ? "An unexpected runtime fault interrupted this sheet. Try reloading the view or return to the main title plate."
            : "Terjadi gangguan runtime tak terduga saat memuat halaman ini. Silakan coba muat ulang atau kembali ke beranda."}
        </p>

        {/* Terminal Error Code Box */}
        <div className="relative z-10 inline-flex items-center gap-2 border-2 border-border bg-card px-4 py-2 shadow-brutal-pill">
          <Terminal className="size-3.5 text-destructive" strokeWidth={2.5} />
          <span className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-foreground">
            {dict.errors.systemErrorCode}
          </span>
        </div>

        {/* Actions */}
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-3.5 pt-2 md:gap-4">
          <button
            type="button"
            onClick={reset}
            className="inline-flex cursor-pointer items-center gap-2.5 border-2 border-border bg-primary px-5 py-3 font-sans text-xs font-black uppercase tracking-[0.07em] text-primary-foreground shadow-brutal transition-all hover:brightness-95 active:translate-x-[4px] active:translate-y-[4px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:px-6 md:text-[13px]"
          >
            <RotateCcw className="size-4" strokeWidth={2.75} />
            <span>{dict.errors.tryAgain}</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2.5 border-2 border-border bg-card px-5 py-3 font-sans text-xs font-black uppercase tracking-[0.07em] text-card-foreground shadow-brutal transition-all hover:bg-muted active:translate-x-[4px] active:translate-y-[4px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:px-6 md:text-[13px]"
          >
            <ArrowLeft className="size-4" strokeWidth={2.5} />
            <span>{dict.errors.backHome}</span>
          </Link>
        </div>
      </div>

      {/* Bottom Crop Marks Bar */}
      <div className="relative z-10 flex w-full items-end justify-between px-5 pb-6 md:px-8 md:pb-7">
        <div className="flex items-end gap-2.5 md:gap-3">
          <div className="size-[18px] shrink-0 border-b-2 border-l-2 border-border md:size-[22px]" />
          <span className="pb-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground md:pb-1 md:text-[11px]">
            {PROFILE_DATA.domain.toUpperCase()}
          </span>
        </div>
        <div className="hidden items-end gap-3 sm:flex">
          <span className="pb-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            SYSTEM RECOVERY MODE
          </span>
          <div className="size-[22px] shrink-0 border-b-2 border-r-2 border-border" />
        </div>
      </div>
    </main>
  );
}
