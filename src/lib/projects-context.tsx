"use client";

import * as React from "react";
import type { ProjectItem } from "@/data/projects";

const ProjectsContext = React.createContext<ProjectItem[]>([]);

export function ProjectsProvider({
  projects,
  children,
}: {
  projects: ProjectItem[];
  children: React.ReactNode;
}) {
  return (
    <ProjectsContext.Provider value={projects}>
      {children}
    </ProjectsContext.Provider>
  );
}

export function useProjects(): ProjectItem[] {
  return React.useContext(ProjectsContext);
}
