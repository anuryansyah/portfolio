import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { AppProviders } from "@/components/providers";
import { Toaster } from "@/components/ui/sonner";
import { getProjects } from "@/data/projects.server";
import { DEFAULT_THEME } from "@/lib/themes";
import "@/styles/globals.css";
import "@/styles/themes.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alifudin Nuryansyah Putra — Fullstack Developer",
  description:
    "Web portfolio pribadi berbasis Warm Mechanical Neobrutalism (Punch UI). Fullstack Developer berbasis di Bandung — React, Next.js, TypeScript, dan NestJS.",
};

const themeInitScript = `
(function() {
  try {
    var root = document.documentElement;
    var savedTheme = localStorage.getItem("portfolio-theme");
    var validThemes = ["tangerine","soft-blue","cyber-yellow","deep-ink","soft-pink","crimson-red"];
    root.setAttribute("data-theme", validThemes.indexOf(savedTheme) !== -1 ? savedTheme : "${DEFAULT_THEME}");
    var savedMode = localStorage.getItem("portfolio-mode");
    if (savedMode === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const projects = getProjects();

  return (
    <html
      lang="id"
      data-theme={DEFAULT_THEME}
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <AppProviders projects={projects}>
          {children}
          <Toaster />
        </AppProviders>
      </body>
    </html>
  );
}
