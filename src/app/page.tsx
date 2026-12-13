import { HybridMenuTrigger } from "@/components/controls/menu-trigger";
import { InvertedMarquee } from "@/components/hero/inverted-marquee";
import { TitlePlateHero } from "@/components/hero/title-plate-hero";
import { AboutBento } from "@/components/sections/about-bento";
import { ContactCta } from "@/components/sections/contact-cta";
import { ProjectsZigzag } from "@/components/sections/projects-zigzag";
import { ToolkitBoard } from "@/components/sections/toolkit-board";
import { PROFILE_DATA } from "@/data/profile";
import { getProjects } from "@/data/projects.server";
import { SKILLS_DATA } from "@/data/skills";

export default function HomePage() {
  const projects = getProjects();

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <HybridMenuTrigger />
      <TitlePlateHero profile={PROFILE_DATA} />
      <InvertedMarquee items={PROFILE_DATA.marqueeItems} />
      <AboutBento profile={PROFILE_DATA} />
      <ProjectsZigzag projects={projects} />
      <ToolkitBoard skills={SKILLS_DATA} />
      <ContactCta profile={PROFILE_DATA} />
    </main>
  );
}
