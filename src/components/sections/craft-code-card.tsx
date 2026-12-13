"use client";

import * as React from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Terminal } from "lucide-react";
import { PROFILE_DATA, type ProfileData } from "@/data/profile";
import { useLanguage } from "@/lib/i18n";
import { MOTION_CONFIG } from "@/lib/motion-config";

interface CraftCodeCardProps {
  craftObject?: ProfileData["craftObject"];
}

interface CodeToken {
  text: string;
  className: string;
}

interface CodeLine {
  indentClass?: string;
  tokens: CodeToken[];
}

export function CraftCodeCard({
  craftObject = PROFILE_DATA.craftObject,
}: CraftCodeCardProps) {
  const { locale, dict } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const cardRef = React.useRef<HTMLDivElement | null>(null);
  const isInView = useInView(cardRef, {
    once: true,
    amount: "some",
    margin: "0px 0px -16% 0px",
  });

  const lines: CodeLine[] = React.useMemo(() => {
    const entries =
      locale === "en"
        ? {
            roleKey: "role",
            roleVal: craftObject.en.role,
            locKey: "location",
            locVal: craftObject.en.location,
            specKey: "specialties",
            specs: craftObject.en.specialties,
            statusKey: "status",
            statusVal: craftObject.en.status,
          }
        : {
            roleKey: "peran",
            roleVal: craftObject.id.peran,
            locKey: "lokasi",
            locVal: craftObject.id.lokasi,
            specKey: "spesialisasi",
            specs: craftObject.id.spesialisasi,
            statusKey: "status",
            statusVal: craftObject.id.status,
          };

    return [
      {
        tokens: [
          { text: "const ", className: "text-neutral-400" },
          { text: "data ", className: "font-bold text-primary" },
          { text: "= {", className: "text-neutral-400" },
        ],
      },
      {
        indentClass: "pl-4 lg:pl-[18px]",
        tokens: [
          { text: `${entries.roleKey}: `, className: "text-secondary" },
          { text: `"${entries.roleVal}",`, className: "text-[#fafaf9]" },
        ],
      },
      {
        indentClass: "pl-4 lg:pl-[18px]",
        tokens: [
          { text: `${entries.locKey}: `, className: "text-secondary" },
          { text: `"${entries.locVal}",`, className: "text-[#fafaf9]" },
        ],
      },
      {
        indentClass: "pl-4 lg:pl-[18px]",
        tokens: [
          { text: `${entries.specKey}: `, className: "text-secondary" },
          { text: "[", className: "text-neutral-400" },
        ],
      },
      ...entries.specs.map((item, idx) => ({
        indentClass: "pl-8 lg:pl-9",
        tokens: [
          {
            text: `"${item}"${idx < entries.specs.length - 1 ? "," : ""}`,
            className: "text-[#fafaf9]",
          },
        ],
      })),
      {
        indentClass: "pl-4 lg:pl-[18px]",
        tokens: [{ text: "],", className: "text-neutral-400" }],
      },
      {
        indentClass: "pl-4 lg:pl-[18px]",
        tokens: [
          { text: `${entries.statusKey}: `, className: "text-secondary" },
          { text: `"${entries.statusVal}"`, className: "text-[#fafaf9]" },
        ],
      },
      {
        tokens: [{ text: "};", className: "text-neutral-400" }],
      },
    ];
  }, [locale, craftObject]);

  const totalChars = React.useMemo(
    () =>
      lines.reduce(
        (sum, line) =>
          sum + line.tokens.reduce((lSum, tok) => lSum + tok.text.length, 0),
        0
      ),
    [lines]
  );

  const shouldAnimate = MOTION_CONFIG.craftTypingEffect && !prefersReducedMotion;
  const [typedChars, setTypedChars] = React.useState(
    MOTION_CONFIG.craftTypingEffect ? 0 : totalChars
  );
  const hasTypedRef = React.useRef(false);
  const isFinishedRef = React.useRef(!MOTION_CONFIG.craftTypingEffect);

  // Jika reduced motion aktif atau bahasa diganti setelah selesai mengetik, langsung tampil penuh
  React.useEffect(() => {
    if (!shouldAnimate || isFinishedRef.current) {
      isFinishedRef.current = true;
      setTypedChars(totalChars);
    }
  }, [shouldAnimate, totalChars]);

  React.useEffect(() => {
    if (!isInView || hasTypedRef.current || !shouldAnimate) {
      return;
    }

    hasTypedRef.current = true;
    isFinishedRef.current = false;
    setTypedChars(0);
    let current = 0;
    const timer = window.setInterval(() => {
      current += 1;
      setTypedChars(current);
      if (current >= totalChars) {
        isFinishedRef.current = true;
        window.clearInterval(timer);
      }
    }, 36);

    return () => window.clearInterval(timer);
  }, [isInView, shouldAnimate, totalChars]);

  const isTyping = typedChars < totalChars;

  // Hitung offset karakter awal per baris untuk slicing token per huruf
  let runningOffset = 0;

  return (
    <div
      ref={cardRef}
      className="flex flex-1 flex-col justify-between gap-3 border-2 border-black bg-dark-surface p-5 shadow-[5px_5px_0px_#000000] lg:p-6 lg:shadow-[6px_6px_0px_#000000]"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal
            className="size-3.5 text-primary lg:size-[15px]"
            strokeWidth={2.5}
          />
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-secondary">
            CRAFT.TS
          </span>
        </div>
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-success">
          {dict.about.craftStatusTag}
        </span>
      </div>

      {/* TypeScript Code Body (Sizer tersembunyi + layer mengetik per huruf agar tinggi stabil) */}
      <div className="relative font-mono text-xs font-medium leading-relaxed lg:text-[13px]">
        {/* Sizer tersembunyi untuk menjaga tinggi kartu tidak bergeser */}
        <div aria-hidden="true" className="invisible flex flex-col gap-[3px]">
          {lines.map((line, lIdx) => (
            <div key={lIdx} className={line.indentClass}>
              {line.tokens.map((tok, tIdx) => (
                <span key={tIdx} className={tok.className}>
                  {tok.text}
                </span>
              ))}
            </div>
          ))}
        </div>

        {/* Layer aktif yang mengetik per huruf */}
        <div className="absolute inset-0 flex flex-col gap-[3px]">
          {lines.map((line, lIdx) => {
            const lineLength = line.tokens.reduce(
              (sum, tok) => sum + tok.text.length,
              0
            );
            const lineStart = runningOffset;
            const lineEnd = lineStart + lineLength;
            runningOffset = lineEnd;

            const isLastLine = lIdx === lines.length - 1;
            const showCursorOnThisLine = isTyping
              ? typedChars >= lineStart && typedChars <= lineEnd
              : shouldAnimate && isLastLine;

            let tokenCursor = lineStart;

            return (
              <div key={lIdx} className={line.indentClass}>
                {line.tokens.map((tok, tIdx) => {
                  const tokStart = tokenCursor;
                  tokenCursor += tok.text.length;

                  const visibleCount = Math.max(
                    0,
                    Math.min(tok.text.length, typedChars - tokStart)
                  );
                  if (visibleCount === 0) return null;

                  return (
                    <span key={tIdx} className={tok.className}>
                      {tok.text.slice(0, visibleCount)}
                    </span>
                  );
                })}
                {showCursorOnThisLine && (
                  <span
                    aria-hidden="true"
                    className={`ml-0.5 inline-block h-[17px] w-[2px] translate-y-[3px] bg-primary ${
                      isTyping ? "" : "animate-pulse"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
