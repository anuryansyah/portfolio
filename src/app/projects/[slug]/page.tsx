import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailView } from "@/components/overlays/project-detail-view";
import { PROFILE_DATA } from "@/data/profile";
import { getProjectBySlug, getProjects } from "@/data/projects.server";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const canonicalPath = `/projects/${project.slug}`;
  const fullUrl = `https://${PROFILE_DATA.domain}${canonicalPath}`;

  return {
    title: project.title.id,
    description: project.summary.id,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      url: fullUrl,
      title: `${project.title.id} — ${PROFILE_DATA.name}`,
      description: project.summary.id,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title.id} — ${PROFILE_DATA.name}`,
      description: project.summary.id,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailView project={project} isModal={false} />;
}
