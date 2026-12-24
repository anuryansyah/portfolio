import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { AppProviders } from "@/components/providers";
import { Toaster } from "@/components/ui/sonner";
import { PROFILE_DATA } from "@/data/profile";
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

const SITE_URL = `https://${PROFILE_DATA.domain}`;
const DEFAULT_TITLE = `${PROFILE_DATA.name} — ${PROFILE_DATA.role.en}`;
const DEFAULT_DESCRIPTION = PROFILE_DATA.aboutBio.id;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s — ${PROFILE_DATA.name}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    PROFILE_DATA.name,
    "Fullstack Developer",
    "Frontend Developer",
    "Web Developer Bandung",
    "React",
    "Next.js",
    "TypeScript",
    "NestJS",
    "PostgreSQL",
    "Punch UI",
    "Portfolio",
  ],
  authors: [{ name: PROFILE_DATA.name, url: SITE_URL }],
  creator: PROFILE_DATA.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    url: SITE_URL,
    siteName: PROFILE_DATA.name,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PROFILE_DATA.name,
      url: SITE_URL,
      jobTitle: PROFILE_DATA.role.en,
      description: PROFILE_DATA.aboutBio.en,
      email: `mailto:${PROFILE_DATA.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: PROFILE_DATA.locationCity,
        addressCountry: "ID",
      },
      sameAs: [PROFILE_DATA.githubUrl, PROFILE_DATA.linkedinUrl],
      knowsAbout: [
        "React.js",
        "Next.js",
        "TypeScript",
        "Node.js",
        "NestJS",
        "PostgreSQL",
        "Tailwind CSS",
        "Design Systems",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      inLanguage: ["id", "en"],
      author: {
        "@id": `${SITE_URL}/#person`,
      },
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <AppProviders projects={projects}>
          {children}
          <Toaster />
        </AppProviders>
        <Analytics debug={false} />
      </body>
    </html>
  );
}
