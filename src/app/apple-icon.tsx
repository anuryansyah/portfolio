import { ImageResponse } from "next/og";
import { getOgFonts } from "@/lib/og-fonts";
import { OgLogoMark } from "@/lib/og-logo";

export const runtime = "nodejs";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#fffbf5",
          paddingRight: 8,
          paddingBottom: 8,
          fontFamily: "Space Grotesk",
        }}
      >
        <OgLogoMark size={142} />
      </div>
    ),
    { ...size, fonts: getOgFonts() }
  );
}
