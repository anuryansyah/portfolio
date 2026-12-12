import type { LocalizedText } from "./profile";

export type SkillCategory = "frontend" | "backend" | "tools";

export interface SkillItem {
  id: string;
  slug: string; // dipakai untuk layoutId={`stack-plaque-${tech.slug}`} & kolom skills.slug
  name: string;
  category: SkillCategory;
  rotation: number; // -2 | -1 | 1 | 2
  context: LocalizedText;
  projectSlugs: string[];
}

export const SKILLS_DATA: SkillItem[] = [
  // Frontend & UI (07 — --primary)
  {
    id: "skill-react",
    slug: "react-js",
    name: "React.js",
    category: "frontend",
    rotation: -2,
    context: {
      id: "Fondasi utama seluruh aplikasi web enterprise, Visual Page Builder, dan design system interaktif.",
      en: "Core foundation across all enterprise web apps, Visual Page Builders, and interactive design systems.",
    },
    projectSlugs: [
      "enterprise-cms-builder",
      "punch-ui",
      "ludus-event",
      "harmone-web",
    ],
  },
  {
    id: "skill-nextjs",
    slug: "next-js-15",
    name: "Next.js 15",
    category: "frontend",
    rotation: 1,
    context: {
      id: "App Router, Server Components, ISR revalidation, dan arsitektur Custom Registry modern.",
      en: "App Router, Server Components, ISR revalidation, and modern Custom Registry architecture.",
    },
    projectSlugs: ["punch-ui"],
  },
  {
    id: "skill-typescript",
    slug: "typescript",
    name: "TypeScript",
    category: "frontend",
    rotation: -1,
    context: {
      id: "End-to-end type safety dari kontrak RESTful API NestJS hingga skema komponen UI.",
      en: "End-to-end type safety from NestJS REST API contracts to UI component schemas.",
    },
    projectSlugs: [
      "enterprise-cms-builder",
      "punch-ui",
      "ludus-event",
      "harmone-web",
    ],
  },
  {
    id: "skill-tailwind",
    slug: "tailwind-css",
    name: "Tailwind CSS",
    category: "frontend",
    rotation: 2,
    context: {
      id: "Sistem token CSS variables, tema multi-preset, dan styling presisi tinggi tanpa CSS membengkak.",
      en: "CSS-variable token architecture, multi-preset theming, and high-precision utility styling.",
    },
    projectSlugs: ["punch-ui"],
  },
  {
    id: "skill-shadcn",
    slug: "shadcn-ui",
    name: "shadcn/ui",
    category: "frontend",
    rotation: -1,
    context: {
      id: "Basis primitif Radix UI & arsitektur Custom Registry untuk 47+ komponen Punch UI.",
      en: "Radix UI primitive foundation and Custom Registry architecture powering 47+ Punch UI components.",
    },
    projectSlugs: ["punch-ui"],
  },
  {
    id: "skill-mui",
    slug: "material-ui",
    name: "Material UI",
    category: "frontend",
    rotation: 1,
    context: {
      id: "Digunakan untuk aplikasi operasional kompleks di sektor manajemen event dan multi-rumah sakit.",
      en: "Used for dense operational dashboards across event management and multi-hospital platforms.",
    },
    projectSlugs: ["ludus-event", "harmone-web"],
  },
  {
    id: "skill-vite",
    slug: "vite",
    name: "Vite",
    category: "frontend",
    rotation: -2,
    context: {
      id: "Build tool super cepat untuk SPA React skala besar dengan HMR instan.",
      en: "Ultra-fast build toolchain powering large-scale React SPAs with instant HMR.",
    },
    projectSlugs: ["ludus-event", "harmone-web"],
  },

  // Backend & DB (06 — --secondary)
  {
    id: "skill-nodejs",
    slug: "node-js",
    name: "Node.js",
    category: "backend",
    rotation: 2,
    context: {
      id: "Runtime utama untuk layanan backend RESTful API, worker, dan tooling monorepo.",
      en: "Primary runtime for backend REST APIs, background workers, and monorepo tooling.",
    },
    projectSlugs: ["enterprise-cms-builder"],
  },
  {
    id: "skill-nestjs",
    slug: "nestjs",
    name: "NestJS",
    category: "backend",
    rotation: -1,
    context: {
      id: "Framework backend modular untuk arsitektur enterprise CMS, RBAC guard, dan API terstruktur.",
      en: "Modular backend framework for enterprise CMS architecture, RBAC guards, and structured APIs.",
    },
    projectSlugs: ["enterprise-cms-builder"],
  },
  {
    id: "skill-express",
    slug: "express-js",
    name: "Express.js",
    category: "backend",
    rotation: 1,
    context: {
      id: "Digunakan untuk microservice ringan, middleware integrasi, dan prototipe REST API di proyek enterprise.",
      en: "Used for lightweight microservices, integration middleware, and REST APIs on enterprise projects.",
    },
    projectSlugs: ["enterprise-cms-builder"],
  },
  {
    id: "skill-postgres",
    slug: "postgresql",
    name: "PostgreSQL",
    category: "backend",
    rotation: -2,
    context: {
      id: "Database relasional utama untuk Dynamic Collections, JSONB bilingual, dan skema CMS enterprise.",
      en: "Primary relational database for Dynamic Collections, bilingual JSONB content, and enterprise CMS schemas.",
    },
    projectSlugs: ["enterprise-cms-builder"],
  },
  {
    id: "skill-mysql",
    slug: "mysql",
    name: "MySQL",
    category: "backend",
    rotation: 1,
    context: {
      id: "Digunakan pada sistem informasi operasional dan integrasi database transaksional.",
      en: "Used across operational information systems and transactional databases.",
    },
    projectSlugs: [],
  },
  {
    id: "skill-mongodb",
    slug: "mongodb",
    name: "MongoDB",
    category: "backend",
    rotation: -1,
    context: {
      id: "Digunakan untuk penyimpanan dokumen skema dinamis dan log aktivitas pada layanan web internal.",
      en: "Used for flexible document schemas and activity logging in internal web services.",
    },
    projectSlugs: [],
  },

  // Arsitektur & Tools (04 — --info)
  {
    id: "skill-monorepo",
    slug: "monorepo",
    name: "Monorepo",
    category: "tools",
    rotation: 2,
    context: {
      id: "Berbagi paket UI, renderer, dan kontrak tipe antara CMS Editor, Live Preview, dan API.",
      en: "Sharing UI packages, renderers, and TypeScript contracts across CMS Editor, Live Preview, and API.",
    },
    projectSlugs: ["enterprise-cms-builder"],
  },
  {
    id: "skill-git",
    slug: "git-gitlab",
    name: "Git & GitLab",
    category: "tools",
    rotation: -1,
    context: {
      id: "Workflow branching tim enterprise, code review MR, dan otomasi pipeline CI/CD.",
      en: "Enterprise team branching workflows, merge request reviews, and CI/CD pipeline automation.",
    },
    projectSlugs: [
      "enterprise-cms-builder",
      "punch-ui",
      "ludus-event",
      "harmone-web",
    ],
  },
  {
    id: "skill-postman",
    slug: "postman",
    name: "Postman",
    category: "tools",
    rotation: 1,
    context: {
      id: "Dokumentasi koleksi endpoint, pengujian kontrak REST API, dan validasi skenario RBAC lintas environment.",
      en: "API collection documentation, REST contract testing, and RBAC validation across environments.",
    },
    projectSlugs: ["enterprise-cms-builder"],
  },
  {
    id: "skill-figma-wonder",
    slug: "figma-wonder",
    name: "Figma & Wonder",
    category: "tools",
    rotation: -2,
    context: {
      id: "Eksplorasi sistem desain, prototipe 16 artboard responsif Light/Dark, hingga handoff token 1:1 ke kode.",
      en: "Design system exploration, 16-artboard Light/Dark responsive prototyping, and 1:1 token handoff to code.",
    },
    projectSlugs: ["punch-ui"],
  },
];
