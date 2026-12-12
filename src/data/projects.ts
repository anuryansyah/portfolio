import type { LocalizedText } from "./profile";

export type ProjectAccentToken = "primary" | "secondary" | "info" | "success";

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
  number: string; // "01" | "02" | "03" | "04"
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
  secondaryCtaLabel: "Live Demo" | "Preview";
  caseStudy: {
    challengeTitle: LocalizedText;
    challengeBody: LocalizedText;
    solutions: ProjectSolutionStep[];
    impacts: LocalizedText[];
  };
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    slug: "enterprise-cms-builder",
    number: "01",
    category: {
      id: "DIGITAL BANKING",
      en: "DIGITAL BANKING",
    },
    period: "OKT 2026 — KINI",
    role: "Fullstack Developer",
    sector: "Digital Banking",
    architecture: "Monorepo (React + NestJS)",
    title: {
      id: "Enterprise CMS & Visual Page Builder",
      en: "Enterprise CMS & Visual Page Builder",
    },
    summary: {
      id: "Membangun Visual Page Builder drag-and-drop responsif dengan paritas live preview, Dynamic Collections, filter engine, serta kontrol akses RBAC dalam arsitektur monorepo.",
      en: "Engineered a responsive drag-and-drop Visual Page Builder with live preview parity, Dynamic Collections, query filter engine, and granular RBAC access control in a monorepo architecture.",
    },
    stickerLabel: "DRAG & DROP ENGINE",
    accentToken: "primary",
    stack: ["React.js", "TypeScript", "NestJS", "PostgreSQL", "Monorepo"],
    screenshots: [
      { label: "01 / VISUAL EDITOR", src: "" },
      { label: "02 / LIVE PREVIEW", src: "" },
      { label: "03 / DYNAMIC COLLECTIONS", src: "" },
      { label: "04 / RBAC PANEL", src: "" },
    ],
    secondaryCtaLabel: "Preview",
    caseStudy: {
      challengeTitle: {
        id: "Publikasi Landing Page Perbankan yang Terlalu Bergantung pada Rilis Teknis",
        en: "Banking Landing Page Releases Bottlenecked by Engineering Cycles",
      },
      challengeBody: {
        id: "Tim konten dan produk membutuhkan perubahan halaman kampanye serta struktur data dinamis dengan cepat, namun tetap mematuhi standar desain korporat, responsivitas lintas perangkat, dan kontrol persetujuan berlapis.",
        en: "Content and product teams needed to ship campaign pages and dynamic structured data rapidly while preserving strict corporate design fidelity, cross-device responsiveness, and multi-role approval governance.",
      },
      solutions: [
        {
          num: "01",
          title: {
            id: "Engine Canvas Drag-and-Drop & Paritas Live Preview",
            en: "Drag-and-Drop Canvas Engine & Live Preview Parity",
          },
          desc: {
            id: "Merancang arsitektur block schema berbasis TypeScript dengan live renderer bersama dalam monorepo sehingga tampilan editor identik 1:1 dengan hasil produksi.",
            en: "Designed a shared TypeScript block-schema and live renderer package inside the monorepo so the editor canvas matches production output 1:1.",
          },
        },
        {
          num: "02",
          title: {
            id: "Dynamic Collections & Filter Query Engine",
            en: "Dynamic Collections & Filter Query Engine",
          },
          desc: {
            id: "Membangun modul koleksi konten fleksibel dengan relasi PostgreSQL dan builder filter dinamis untuk menampilkan katalog promo, cabang, serta artikel secara otomatis.",
            en: "Built flexible content collections backed by PostgreSQL with a dynamic filter engine to bind promos, branches, and articles automatically.",
          },
        },
        {
          num: "03",
          title: {
            id: "Kontrol Akses RBAC & Audit Workflow",
            en: "Granular RBAC & Publishing Audit Workflow",
          },
          desc: {
            id: "Mengimplementasikan guard NestJS untuk pemisahan peran editor, reviewer, dan publisher lengkap dengan riwayat versi halaman.",
            en: "Implemented NestJS role guards separating editors, reviewers, and publishers alongside page version history.",
          },
        },
      ],
      impacts: [
        {
          id: "Memangkas waktu publikasi halaman kampanye baru dari hitungan hari menjadi hitungan menit.",
          en: "Cut new campaign page turnaround from days down to minutes.",
        },
        {
          id: "Menghilangkan ketidaksesuaian visual antara draft editor dan situs live berkat shared renderer.",
          en: "Eliminated visual drift between editor drafts and production via shared rendering packages.",
        },
        {
          id: "Memperkuat tata kelola konten perbankan lewat kontrol akses RBAC yang terukur.",
          en: "Strengthened banking content governance through auditable RBAC workflows.",
        },
      ],
    },
  },
  {
    slug: "punch-ui",
    number: "02",
    category: {
      id: "OPEN SOURCE",
      en: "OPEN SOURCE",
    },
    period: "2025 — KINI",
    role: "Creator & Maintainer",
    sector: "Design System / OSS",
    architecture: "Next.js 15 + Custom Registry",
    title: {
      id: "PUNCH UI — Neobrutalist Registry",
      en: "PUNCH UI — Neobrutalist Registry",
    },
    summary: {
      id: "Library komponen shadcn/ui bergaya Neobrutalist dengan 47+ komponen interaktif, 6 preset warna live, Custom Theme Builder otomatis kontras WCAG, serta dokumentasi bilingual ID/EN.",
      en: "Neobrutalist shadcn/ui component registry featuring 47+ interactive components, 6 live color presets, WCAG-aware Custom Theme Builder, and bilingual ID/EN documentation.",
    },
    stickerLabel: "47+ COMPONENTS",
    accentToken: "secondary",
    stack: [
      "Next.js 15",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    screenshots: [
      { label: "01 / REGISTRY OVERVIEW", src: "" },
      { label: "02 / 6 LIVE THEMES", src: "" },
      { label: "03 / THEME BUILDER", src: "" },
      { label: "04 / BILINGUAL DOCS", src: "" },
    ],
    liveUrl: "https://punch-ui-seven.vercel.app",
    repoUrl: "https://github.com/anuryansyah/punch-ui",
    secondaryCtaLabel: "Live Demo",
    caseStudy: {
      challengeTitle: {
        id: "Membangun Sistem Neobrutalism yang Tetap Aksesibel & Siap Produksi",
        en: "Crafting a Production-Ready, Accessible Neobrutalist Design System",
      },
      challengeBody: {
        id: "Banyak kit Neobrutalism hanya berhenti di konsep visual tanpa aksesibilitas keyboard, kontras warna yang aman, maupun kemudahan instalasi per komponen seperti ekosistem shadcn/ui.",
        en: "Many Neobrutalist UI kits stop at visual demos without keyboard accessibility, reliable color contrast, or effortless per-component installation like shadcn/ui.",
      },
      solutions: [
        {
          num: "01",
          title: {
            id: "47+ Komponen Radix UI + Custom Registry CLI",
            en: "47+ Radix UI Primitives & Custom Registry CLI",
          },
          desc: {
            id: "Menyusun seluruh komponen di atas Radix UI & Tailwind CSS v3 dengan format registry.json resmi agar bisa dipasang langsung via npx shadcn@latest add.",
            en: "Built all 47+ components on Radix UI and Tailwind CSS v3 using the official registry.json schema for instant installation via npx shadcn@latest add.",
          },
        },
        {
          num: "02",
          title: {
            id: "6 Preset Warna & Kalkulator Kontras WCAG Otomatis",
            en: "6 Live Presets & Automatic WCAG Contrast Engine",
          },
          desc: {
            id: "Menyediakan Theme Builder interaktif yang otomatis menghitung warna teks foreground kontras tinggi dan menghasilkan potongan CSS siap salin.",
            en: "Created an interactive Theme Builder that automatically computes WCAG-compliant foreground colors and exports copy-ready CSS tokens.",
          },
        },
        {
          num: "03",
          title: {
            id: "Dokumentasi Interaktif Bilingual ID | EN",
            en: "Interactive Bilingual ID | EN Documentation",
          },
          desc: {
            id: "Dilengkapi preview langsung, Shiki syntax highlighting, pencarian cepat Cmd+K, serta panduan integrasi Next.js dan Vite.",
            en: "Equipped with live interactive previews, Shiki syntax highlighting, Cmd+K quick search, and Next.js + Vite integration guides.",
          },
        },
      ],
      impacts: [
        {
          id: "Menghasilkan 47+ komponen publik yang dapat diinstal langsung lintas proyek React & Next.js.",
          en: "Shipped 47+ public registry items installable across React and Next.js apps.",
        },
        {
          id: "Menjadi fondasi visual utama (dogfooding 1:1) bagi situs portfolio dan dashboard CMS ini.",
          en: "Serves as the live 1:1 visual foundation powering this portfolio and its custom CMS.",
        },
        {
          id: "Menjaga konsistensi border 2px, hard offset shadow, dan kontras WCAG di Light maupun Dark Mode.",
          en: "Maintains strict 2px borders, hard offset shadows, and WCAG contrast across Light and Dark modes.",
        },
      ],
    },
  },
  {
    slug: "ludus-event",
    number: "03",
    category: {
      id: "EVENT TECH",
      en: "EVENT TECH",
    },
    period: "MAR 2026 — KINI",
    role: "Frontend / Fullstack Developer",
    sector: "Event & Sports Tech",
    architecture: "React + TypeScript + Vite",
    title: {
      id: "Ludus Event — Turnamen & Ticketing",
      en: "Ludus Event — Tournament & Ticketing",
    },
    summary: {
      id: "Platform manajemen event multi-peran (portal publik, tim, atlet, pembayaran) lengkap dengan bracket eliminasi drag-and-drop, QR Scanner peserta, serta editor ID card & sertifikat.",
      en: "Multi-role event management platform (public portal, teams, athletes, payments) featuring drag-and-drop elimination brackets, participant QR scanner, and ID card & certificate editor.",
    },
    stickerLabel: "BRACKET & QR",
    accentToken: "info",
    stack: ["React.js", "TypeScript", "Material UI", "Vite"],
    screenshots: [
      { label: "01 / PUBLIC PORTAL", src: "" },
      { label: "02 / BRACKET EDITOR", src: "" },
      { label: "03 / QR CHECK-IN", src: "" },
      { label: "04 / ID CARD BUILDER", src: "" },
    ],
    secondaryCtaLabel: "Preview",
    caseStudy: {
      challengeTitle: {
        id: "Menyatukan Registrasi Atlet, Bagan Pertandingan, dan Operasional Lapangan",
        en: "Unifying Athlete Registration, Live Brackets, and On-Site Operations",
      },
      challengeBody: {
        id: "Penyelenggara turnamen sebelumnya terpaksa menggabungkan spreadsheet terpisah, generator bagan manual, dan cetak kartu peserta konvensional yang rawan kesalahan saat hari-H.",
        en: "Tournament organizers previously stitched together spreadsheets, manual bracket tools, and static badge templates that caused bottlenecks on event day.",
      },
      solutions: [
        {
          num: "01",
          title: {
            id: "Bracket Eliminasi Interaktif Drag-and-Drop",
            en: "Interactive Drag-and-Drop Elimination Brackets",
          },
          desc: {
            id: "Membangun editor bagan turnamen untuk seeding peserta, pembaruan skor real-time, serta visualisasi jalur babak gugur secara jelas.",
            en: "Built an interactive tournament bracket editor for participant seeding, real-time score progression, and clear knockout visualization.",
          },
        },
        {
          num: "02",
          title: {
            id: "QR Scanner Verifikasi & Portal Multi-Peran",
            en: "QR Check-In Verification & Multi-Role Portals",
          },
          desc: {
            id: "Menyediakan alur terpisah untuk publik, manajer tim, atlet, dan panitia lapangan dengan pemindaian QR cepat di pintu masuk.",
            en: "Delivered tailored workflows for public attendees, team managers, athletes, and on-site staff with rapid QR check-in scanning.",
          },
        },
        {
          num: "03",
          title: {
            id: "Editor Template ID Card & Sertifikat Otomatis",
            en: "Automated ID Card & Certificate Template Editor",
          },
          desc: {
            id: "Memungkinkan panitia menyusun tata letak kartu peserta dan sertifikat dengan binding data atlet siap cetak massal.",
            en: "Enabled organizers to design custom badge and certificate layouts with automatic athlete data binding for bulk export.",
          },
        },
      ],
      impacts: [
        {
          id: "Mempercepat proses check-in dan validasi atlet di lokasi acara secara signifikan.",
          en: "Significantly accelerated on-site athlete check-in and verification.",
        },
        {
          id: "Mengurangi kesalahan seeding dan distribusi sertifikat melalui otomatisasi data terpusat.",
          en: "Reduced seeding and certificate errors through centralized data automation.",
        },
        {
          id: "Menyatukan portal publik, transaksi pembayaran, dan kendali panitia dalam satu ekosistem.",
          en: "Unified public ticketing, payment tracking, and organizer controls in one ecosystem.",
        },
      ],
    },
  },
  {
    slug: "harmone-web",
    number: "04",
    category: {
      id: "HEALTHTECH",
      en: "HEALTHTECH",
    },
    period: "AGU — DES 2025",
    role: "Frontend Developer",
    sector: "Healthcare Operations",
    architecture: "Multi-Hospital SPA (React + Vite)",
    title: {
      id: "Harmone Web — Operasional & Aset RS",
      en: "Harmone Web — Hospital Ops & Assets",
    },
    summary: {
      id: "Aplikasi operasional multi-rumah sakit dengan dynamic form builder, modul Assets Management berbasis QR Code (mutasi & pelacakan), Monitoring Tugas, dan Excel Report Builder.",
      en: "Multi-hospital operations suite featuring a dynamic form builder, QR-powered Assets Management (transfers & tracking), Task Monitoring, and an Excel Report Builder.",
    },
    stickerLabel: "MULTI-HOSPITAL",
    accentToken: "success",
    stack: ["React.js", "TypeScript", "Material UI", "Vite"],
    screenshots: [
      { label: "01 / MULTI-RS DASHBOARD", src: "" },
      { label: "02 / DYNAMIC FORM BUILDER", src: "" },
      { label: "03 / QR ASSETS TRACKING", src: "" },
      { label: "04 / EXCEL REPORT BUILDER", src: "" },
    ],
    secondaryCtaLabel: "Preview",
    caseStudy: {
      challengeTitle: {
        id: "Standardisasi Operasional & Pelacakan Aset Medis Lintas Cabang Rumah Sakit",
        en: "Standardizing Operations & Medical Asset Tracking Across Hospital Branches",
      },
      challengeBody: {
        id: "Setiap unit rumah sakit memiliki formulir inspeksi berbeda, alur mutasi aset medis yang kompleks, serta kebutuhan ekspor laporan berkala yang sebelumnya menyita waktu tim operasional.",
        en: "Hospital branches operated with varying inspection checklists, complex medical asset transfers, and recurring reporting needs that drained operational hours.",
      },
      solutions: [
        {
          num: "01",
          title: {
            id: "Dynamic Form Builder untuk Inspeksi & Operasional",
            en: "Dynamic Form Builder for Clinical & Facility Ops",
          },
          desc: {
            id: "Mengembangkan pembuat formulir dinamis yang memungkinkan admin RS menyusun field, validasi, dan template inspeksi tanpa mengubah kode.",
            en: "Built a configurable form builder empowering hospital admins to compose fields, validations, and checklists without code deployments.",
          },
        },
        {
          num: "02",
          title: {
            id: "Assets Management Berbasis QR Code",
            en: "QR Code-Based Medical Assets Management",
          },
          desc: {
            id: "Membangun modul inventaris aset dengan label QR untuk mencatat lokasi, status pemeliharaan, dan riwayat mutasi antar ruangan maupun cabang.",
            en: "Implemented QR-tagged asset tracking covering room locations, maintenance logs, and inter-branch transfer history.",
          },
        },
        {
          num: "03",
          title: {
            id: "Monitoring Tugas & Excel Report Builder",
            en: "Task Monitoring & Custom Excel Report Builder",
          },
          desc: {
            id: "Menyediakan pantauan progres tugas lintas unit beserta penyusun kolom ekspor Excel sesuai format pelaporan manajemen.",
            en: "Delivered cross-department task monitoring paired with a configurable Excel report exporter tailored to management templates.",
          },
        },
      ],
      impacts: [
        {
          id: "Meningkatkan visibilitas lokasi dan status mutasi aset di berbagai cabang rumah sakit.",
          en: "Improved real-time visibility into asset locations and transfers across hospital branches.",
        },
        {
          id: "Menghemat waktu rekap laporan operasional mingguan berkat Excel Report Builder terintegrasi.",
          en: "Saved weekly operational reporting hours via the integrated Excel Report Builder.",
        },
        {
          id: "Mempercepat adaptasi SOP baru antar unit rumah sakit melalui Dynamic Form Builder.",
          en: "Accelerated rollout of updated SOP checklists across departments via the Dynamic Form Builder.",
        },
      ],
    },
  },
];
