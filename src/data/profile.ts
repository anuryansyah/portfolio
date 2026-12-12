export type LocalizedText = {
  id: string;
  en: string;
};

export interface ProfileData {
  name: string;
  role: LocalizedText;
  locationShort: string;
  locationCity: string;
  locationMeta: LocalizedText;
  coordinates: string;
  estLabel: string;
  sheetsLabel: string;
  experienceYears: string;
  experienceLabel: LocalizedText;
  openToWork: boolean;
  email: string;
  whatsappNumber: string;
  whatsappUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  cvPdfUrl: string;
  domain: string;
  marqueeItems: string[];
  aboutHeadline: LocalizedText;
  aboutBio: LocalizedText;
  craftObject: {
    id: {
      peran: string;
      lokasi: string;
      spesialisasi: string[];
      status: string;
    };
    en: {
      role: string;
      location: string;
      specialties: string[];
      status: string;
    };
  };
  contactHeadline: LocalizedText;
  contactLead: LocalizedText;
}

export const PROFILE_DATA: ProfileData = {
  name: "Alifudin Nuryansyah Putra",
  role: {
    id: "Fullstack Developer",
    en: "Fullstack Developer",
  },
  locationShort: "BANDUNG, ID",
  locationCity: "Bandung",
  locationMeta: {
    id: "Indonesia • Remote OK",
    en: "Indonesia • Remote OK",
  },
  coordinates: "06°55'S 107°36'E",
  estLabel: "EST. 2026 — BANDUNG, ID",
  sheetsLabel: "06 SHEETS",
  experienceYears: "3+",
  experienceLabel: {
    id: "Tahun Web Skala Bisnis",
    en: "Years in Enterprise Web",
  },
  openToWork: true,
  email: "alifudin.nuryansyah@gmail.com",
  whatsappNumber: "+6285156059097",
  whatsappUrl: "https://wa.me/6285156059097",
  githubUrl: "https://github.com/anuryansyah",
  linkedinUrl: "https://linkedin.com/in/alifudin-nuryansyah",
  cvPdfUrl: "/cv/Alifudin-Nuryansyah-Putra-CV.pdf",
  domain: "anuryansyah.cv",
  marqueeItems: [
    "FULLSTACK DEVELOPMENT",
    "VISUAL PAGE BUILDER",
    "REACT & NEXT.JS",
    "NESTJS & NODE.JS",
    "POSTGRESQL",
    "MONOREPO ARCHITECTURE",
    "INTERACTIVE UI",
  ],
  aboutHeadline: {
    id: "Membangun web yang kuat secara sistem & berani secara visual.",
    en: "Building web systems engineered for scale & crafted with visual boldness.",
  },
  aboutBio: {
    id: "Fullstack Developer berbasis di Bandung dengan pengalaman 3+ tahun membangun aplikasi web skala enterprise di sektor perbankan digital, kesehatan, dan manajemen event. Berfokus pada ekosistem React, Next.js, TypeScript, dan NestJS untuk menghadirkan produk digital yang kuat secara arsitektur, berkarakter secara visual, dan siap tumbuh bersama bisnis Anda.",
    en: "Bandung-based Fullstack Developer with 3+ years of experience delivering enterprise web applications across digital banking, healthcare, and event management. Focused on React, Next.js, TypeScript, and NestJS to ship architecturally solid, visually distinctive products built to grow with your business.",
  },
  craftObject: {
    id: {
      peran: "Fullstack Developer",
      lokasi: "Bandung, ID",
      spesialisasi: [
        "Visual Page Builder",
        "RESTful API",
        "Arsitektur Monorepo",
      ],
      status: "Terbuka untuk kolaborasi",
    },
    en: {
      role: "Fullstack Developer",
      location: "Bandung, ID",
      specialties: [
        "Visual Page Builder",
        "RESTful API",
        "Monorepo Architecture",
      ],
      status: "Open for collaboration",
    },
  },
  contactHeadline: {
    id: "Siap Memulai Proyek Berikutnya?",
    en: "Ready to Start Your Next Project?",
  },
  contactLead: {
    id: "Terbuka untuk kesempatan kerja penuh waktu, remote, maupun kolaborasi pengembangan aplikasi web skala bisnis.",
    en: "Open to full-time, remote opportunities, and collaborative enterprise web application builds.",
  },
};
