import { ImageResponse } from "next/og";
import { PROFILE_DATA } from "@/data/profile";
import { getOgFonts } from "@/lib/og-fonts";
import { OgLogoMark } from "@/lib/og-logo";

export const runtime = "nodejs";

export const alt = `${PROFILE_DATA.name} — ${PROFILE_DATA.role.en}`;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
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
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontFamily: "JetBrains Mono",
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#525252",
            }}
          >
            <span>SHEET 00 // PORTFOLIO</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: "#ffe566",
              border: "3px solid #000000",
              boxShadow: "4px 4px 0px #000000",
              padding: "8px 18px",
              fontFamily: "JetBrains Mono",
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: "0.08em",
            }}
          >
            <span>{PROFILE_DATA.locationShort}</span>
          </div>
        </div>

        {/* Center Identity Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 48,
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 22,
              flex: 1,
            }}
          >
            <div
              style={{
                display: "flex",
                fontFamily: "Space Grotesk",
                fontSize: 66,
                fontWeight: 700,
                lineHeight: 1.0,
                letterSpacing: "-0.03em",
                textTransform: "uppercase",
              }}
            >
              {PROFILE_DATA.name}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  height: 48,
                  backgroundColor: "#ff8a00",
                  border: "3px solid #000000",
                  boxShadow: "5px 5px 0px #000000",
                  padding: "0 20px",
                  fontFamily: "Space Grotesk",
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                }}
              >
                {PROFILE_DATA.role.en}
              </div>

              {PROFILE_DATA.openToWork && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    height: 48,
                    backgroundColor: "#10b981",
                    border: "3px solid #000000",
                    boxShadow: "5px 5px 0px #000000",
                    padding: "0 20px",
                    fontFamily: "Space Grotesk",
                    fontSize: 20,
                    fontWeight: 700,
                    letterSpacing: "0.04em",
                  }}
                >
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 999,
                      backgroundColor: "#000000",
                    }}
                  />
                  <span>OPEN TO WORK</span>
                </div>
              )}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              paddingRight: 10,
              paddingBottom: 10,
            }}
          >
            <OgLogoMark size={184} />
          </div>
        </div>

        {/* Bottom Bar */}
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
            React · Next.js · TypeScript · NestJS · PostgreSQL
          </span>
          <span
            style={{
              fontFamily: "JetBrains Mono",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.04em",
            }}
          >
            {PROFILE_DATA.domain}
          </span>
        </div>
      </div>
    ),
    { ...size, fonts: getOgFonts() }
  );
}
