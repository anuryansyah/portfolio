import type { LocalizedText } from "./profile";

export type ProjectAccentToken =
  | "primary"
  | "secondary"
  | "info"
  | "success"
  | "warning"
  | "danger";

export interface ProjectScreenshot {
  label: string;
  src: string;
}

export interface ProjectSolutionStep {
  num: string;
  title: LocalizedText;
  desc: LocalizedText;
}

export interface ProjectItem {
  slug: string;
  /** Diisi otomatis oleh loader berdasarkan urutan nama file (01, 02, 03, ...) setelah filter hidden */
  number: string;
  /** Set true di JSON untuk menyembunyikan proyek dari portfolio */
  hidden?: boolean;
  category: LocalizedText;
  period: string;
  role: string;
  sector: string;
  architecture: string;
  title: LocalizedText;
  summary: LocalizedText;
  stickerLabel: string;
  accentToken: ProjectAccentToken;
  stack: string[];
  screenshots: ProjectScreenshot[];
  liveUrl?: string;
  repoUrl?: string;
  secondaryCtaLabel?: "Live Demo" | "Preview";
  caseStudy: {
    challengeTitle: LocalizedText;
    challengeBody: LocalizedText;
    solutions: ProjectSolutionStep[];
    impacts: LocalizedText[];
  };
}
