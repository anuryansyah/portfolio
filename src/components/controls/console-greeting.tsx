"use client";

import * as React from "react";
import { PROFILE_DATA } from "@/data/profile";

let hasPrintedGreeting = false;

/**
 * Styled DevTools Console Easter Egg bergaya Warm Mechanical Neobrutalism (Punch UI).
 * Menggunakan guard level modul agar hanya tampil 1x meski React StrictMode aktif.
 */
export function ConsoleGreeting() {
  React.useEffect(() => {
    if (hasPrintedGreeting || typeof window === "undefined") return;
    hasPrintedGreeting = true;

    const badgePrimary = [
      "background: #ff8a00",
      "color: #000000",
      "font-weight: 900",
      "font-size: 13px",
      "padding: 5px 10px",
      "border: 2px solid #000000",
      "font-family: ui-monospace, SFMono-Regular, Menlo, monospace",
    ].join(";");

    const badgeSecondary = [
      "background: #ffe566",
      "color: #000000",
      "font-weight: 900",
      "font-size: 13px",
      "padding: 5px 10px",
      "border: 2px solid #000000",
      "border-left: none",
      "font-family: ui-monospace, SFMono-Regular, Menlo, monospace",
    ].join(";");

    const heading = [
      "color: #ff8a00",
      "font-weight: 800",
      "font-size: 12px",
      "font-family: ui-monospace, SFMono-Regular, Menlo, monospace",
    ].join(";");

    const body = [
      "color: #a8a29e",
      "font-size: 12px",
      "line-height: 1.6",
      "font-family: ui-monospace, SFMono-Regular, Menlo, monospace",
    ].join(";");

    // eslint-disable-next-line no-console
    console.log(
      `%c AN // PUNCH UI %c ${PROFILE_DATA.domain} %c\n\n` +
        `%cHalo, fellow developer! 👋%c\n` +
        `${PROFILE_DATA.name} — ${PROFILE_DATA.role.en} (${PROFILE_DATA.locationShort})\n` +
        `Built with Next.js 15, React 19, TypeScript, Tailwind CSS & Punch UI.\n\n` +
        `Shortcuts : [M] Menu  •  [D] Dark Mode  •  [T] Themes  •  [L] ID/EN  •  [ESC] Close\n` +
        `GitHub    : ${PROFILE_DATA.githubUrl}\n` +
        `LinkedIn  : ${PROFILE_DATA.linkedinUrl}\n` +
        `Email     : ${PROFILE_DATA.email}\n`,
      badgePrimary,
      badgeSecondary,
      "",
      heading,
      body
    );
  }, []);

  return null;
}
