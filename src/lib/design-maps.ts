import type * as React from "react";
import {
  Database,
  Download,
  Github,
  Layers,
  Linkedin,
  MessageCircle,
  Wrench,
} from "lucide-react";
import type { ProfileData } from "@/data/profile";
import type { ProjectAccentToken } from "@/data/projects";
import type { SkillCategory } from "@/data/skills";

export const PROJECT_ACCENT_SURFACE: Record<ProjectAccentToken, string> = {
  primary: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  info: "bg-info text-info-foreground",
  success: "bg-success text-success-foreground",
  warning: "bg-warning text-warning-foreground",
  danger: "bg-destructive text-destructive-foreground",
};

export const PROJECT_ACCENT_STICKER_SHADOW: Record<ProjectAccentToken, string> =
  {
    primary: "shadow-[3px_3px_0px_var(--primary)]",
    secondary: "shadow-[3px_3px_0px_var(--secondary)]",
    info: "shadow-[3px_3px_0px_var(--info)]",
    success: "shadow-[3px_3px_0px_var(--success)]",
    warning: "shadow-[3px_3px_0px_var(--warning)]",
    danger: "shadow-[3px_3px_0px_var(--destructive)]",
  };

/** Memetakan `ProjectAccentToken` langsung ke prop `variant` milik Punch UI Button & Badge. */
export const PROJECT_ACCENT_VARIANT: Record<
  ProjectAccentToken,
  "default" | "secondary" | "info" | "success" | "warning" | "danger"
> = {
  primary: "default",
  secondary: "secondary",
  info: "info",
  success: "success",
  warning: "warning",
  danger: "danger",
};

export interface SkillCategoryMeta {
  surface: string;
  swatch: string;
  labelId: string;
  labelEn: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

export const SKILL_CATEGORY_META: Record<SkillCategory, SkillCategoryMeta> = {
  frontend: {
    surface: "bg-primary text-primary-foreground",
    swatch: "bg-primary",
    labelId: "FRONTEND & UI",
    labelEn: "FRONTEND & UI",
    icon: Layers,
  },
  backend: {
    surface: "bg-secondary text-secondary-foreground",
    swatch: "bg-secondary",
    labelId: "BACKEND & DATABASE",
    labelEn: "BACKEND & DATABASE",
    icon: Database,
  },
  tools: {
    surface: "bg-info text-info-foreground",
    swatch: "bg-info",
    labelId: "ARSITEKTUR & TOOLS",
    labelEn: "ARCHITECTURE & TOOLS",
    icon: Wrench,
  },
};

export interface SocialLinkItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  style: string;
  download?: boolean;
}

export function getSocialLinks(
  profile: ProfileData,
  cvHref: string,
  cvLabel: string
): SocialLinkItem[] {
  return [
    {
      label: "GitHub",
      href: profile.githubUrl,
      icon: Github,
      style: "bg-brand-github text-white",
    },
    {
      label: "LinkedIn",
      href: profile.linkedinUrl,
      icon: Linkedin,
      style: "bg-brand-linkedin text-white",
    },
    {
      label: "WhatsApp",
      href: profile.whatsappUrl,
      icon: MessageCircle,
      style: "bg-brand-whatsapp text-black",
    },
    {
      label: cvLabel,
      href: cvHref,
      icon: Download,
      style: "bg-primary text-primary-foreground",
      download: true,
    },
  ];
}
