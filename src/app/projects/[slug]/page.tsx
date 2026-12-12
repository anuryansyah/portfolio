import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailView } from "@/components/overlays/project-detail-view";
import { PROJECTS_DATA } from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS_DATA.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS_DATA.find((item) => item.slug === slug);
  if (!project) return {};

  return {
    title: `${project.title.id} — Alifudin Nuryansyah Putra`,
    description: project.summary.id,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS_DATA.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailView project={project} isModal={false} />;
}
