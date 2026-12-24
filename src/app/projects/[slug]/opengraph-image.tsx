import { ImageResponse } from "next/og";
import { PROFILE_DATA } from "@/data/profile";
import type { ProjectAccentToken } from "@/data/projects";
import { getProjectBySlug, getProjects } from "@/data/projects.server";
import { getOgFonts } from "@/lib/og-fonts";
import { OgLogoMark } from "@/lib/og-logo";

export const runtime = "nodejs";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const ACCENT_COLORS: Record<ProjectAccentToken, { bg: string; fg: string }> = {
  primary: { bg: "#ff8a00", fg: "#000000" },
  secondary: { bg: "#ffe566", fg: "#000000" },
  info: { bg: "#06b6d4", fg: "#000000" },
  success: { bg: "#10b981", fg: "#000000" },
  warning: { bg: "#eab308", fg: "#000000" },
  danger: { bg: "#be123c", fg: "#ffffff" },
};

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const accent = project
    ? ACCENT_COLORS[project.accentToken]
    : ACCENT_COLORS.primary;
  const title = project?.title.id ?? PROFILE_DATA.name;
  const category = project
    ? `${project.number} // ${project.category.id}`
    : "PROJECT CASE STUDY";
  const period = project?.period ?? "";
  const stack = project?.stack.slice(0, 5) ?? [];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#fffbf5",
          color: "#000000",
          padding: "44px 56px",
          border: "12px solid #000000",
          fontFamily: "Space Grotesk",
        }}
      >
        {/* Top Meta Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                height: 44,
                backgroundColor: accent.bg,
                color: accent.fg,
                border: "3px solid #000000",
                boxShadow: "4px 4px 0px #000000",
                padding: "0 18px",
                fontFamily: "JetBrains Mono",
                fontSize: 18,
                fontWeight: 700,
                textTransform: "uppercase",
              }}
            >
              {category}
            </div>

            {period && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  height: 44,
                  backgroundColor: "#ffffff",
                  border: "3px solid #000000",
                  padding: "0 16px",
                  fontFamily: "JetBrains Mono",
                  fontSize: 17,
                  fontWeight: 700,
                  color: "#525252",
                }}
              >
                {period}
              </div>
            )}
          </div>

          <OgLogoMark size={74} />
        </div>

        {/* Project Title & Stack */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: "Space Grotesk",
              fontSize: 58,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
            }}
          >
            {title}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {stack.map((tech) => (
              <div
                key={tech}
                style={{
                  display: "flex",
                  backgroundColor: "#f5efe6",
                  border: "3px solid #000000",
                  padding: "8px 16px",
                  fontFamily: "Space Grotesk",
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                {tech}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "3px solid #000000",
            paddingTop: 18,
          }}
        >
          <span
            style={{
              fontFamily: "JetBrains Mono",
              fontSize: 19,
              fontWeight: 700,
              color: "#525252",
            }}
          >
            {`${PROFILE_DATA.name} — ${PROFILE_DATA.role.en}`}
          </span>
          <span
            style={{
              fontFamily: "JetBrains Mono",
              fontSize: 21,
              fontWeight: 700,
            }}
          >
            {`${PROFILE_DATA.domain}/projects/${slug}`}
          </span>
        </div>
      </div>
    ),
    { ...size, fonts: getOgFonts() }
  );
}
