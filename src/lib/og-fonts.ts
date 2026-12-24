import fs from "node:fs";
import path from "node:path";

type OgFontWeight = 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;

interface OgFontOption {
  name: string;
  data: Buffer;
  weight: OgFontWeight;
  style: "normal";
}

let cachedFonts: OgFontOption[] | null = null;

/**
 * Memuat font Space Grotesk Bold & JetBrains Mono Bold lokal untuk Next.js `ImageResponse`
 * agar favicon Apple & OG Image 100% selaras dengan tipografi website.
 */
export function getOgFonts(): OgFontOption[] {
  if (cachedFonts) return cachedFonts;

  const fontsDir = path.join(process.cwd(), "src", "assets", "fonts");
  const spaceGroteskBold = fs.readFileSync(
    path.join(fontsDir, "SpaceGrotesk-Bold.ttf")
  );
  const jetbrainsMonoBold = fs.readFileSync(
    path.join(fontsDir, "JetBrainsMono-Bold.ttf")
  );

  cachedFonts = [
    {
      name: "Space Grotesk",
      data: spaceGroteskBold,
      weight: 700,
      style: "normal",
    },
    {
      name: "JetBrains Mono",
      data: jetbrainsMonoBold,
      weight: 700,
      style: "normal",
    },
  ];

  return cachedFonts;
}
