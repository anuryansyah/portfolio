import skillsJson from "../../content/skills.json";
import type { LocalizedText } from "./profile";

export type SkillCategory = "frontend" | "backend" | "tools";

export interface SkillItem {
  id: string;
  slug: string; // dipakai untuk layoutId={`stack-plaque-${tech.slug}`}
  name: string;
  category: SkillCategory;
  context: LocalizedText;
  projectSlugs: string[];
}

export const SKILLS_DATA: SkillItem[] = skillsJson.skills as SkillItem[];
