import fs from "node:fs";
import path from "node:path";
import type { ProjectItem } from "./projects";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

type RawProjectJson = Omit<ProjectItem, "number"> & {
  $schema?: string;
  number?: string;
};

/**
 * Auto-load semua file `*.json` di `content/projects/`:
 * - Diurutkan otomatis berdasarkan nama file (natural numeric sort: 01, 02, ..., 10)
 * - Proyek dengan `"hidden": true` otomatis disembunyikan
 * - Field `number` ("01", "02", ...) diisi otomatis sesuai urutan tampil
 */
export function getProjects(): ProjectItem[] {
  if (!fs.existsSync(PROJECTS_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith(".json") && !file.startsWith("_"))
    .sort((a, b) =>
      a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
    );

  const visibleProjects: Omit<ProjectItem, "number">[] = [];

  for (const file of files) {
    const fullPath = path.join(PROJECTS_DIR, file);
    const content = fs.readFileSync(fullPath, "utf-8");
    const parsed = JSON.parse(content) as RawProjectJson;

    if (parsed.hidden === true) {
      continue;
    }

    const { $schema: _schema, number: _ignoredNumber, ...rest } = parsed;
    void _schema;
    void _ignoredNumber;

    visibleProjects.push({
      ...rest,
      liveUrl: rest.liveUrl?.trim() ? rest.liveUrl.trim() : undefined,
      repoUrl: rest.repoUrl?.trim() ? rest.repoUrl.trim() : undefined,
    });
  }

  return visibleProjects.map((project, index) => ({
    ...project,
    number: String(index + 1).padStart(2, "0"),
  }));
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return getProjects().find((project) => project.slug === slug);
}
