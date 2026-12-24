import * as React from "react";

interface OgLogoMarkProps {
  /** Ukuran sisi kotak utama (belum termasuk shadow), default 120px */
  size?: number;
}

/**
 * Logo Option 3B3 (A · ↗ · .CV · N) versi Satori-safe (`display: flex`)
 * untuk dipakai di `apple-icon.tsx` dan `opengraph-image.tsx`.
 */
export function OgLogoMark({ size = 120 }: OgLogoMarkProps) {
  const border = Math.max(3, Math.round(size * 0.04));
  const divider = Math.max(2, Math.round(size * 0.03));
  const shadowOffset = Math.max(4, Math.round(size * 0.06));
  const letterSize = Math.round(size * 0.31);
  const cvSize = Math.round(size * 0.145);
  const arrowSize = Math.round(size * 0.24);

  return (
    <div
      style={{
        display: "flex",
        width: size,
        height: size,
        border: `${border}px solid #000000`,
        boxShadow: `${shadowOffset}px ${shadowOffset}px 0px #ff8a00`,
        backgroundColor: "#ffffff",
        flexDirection: "column",
      }}
    >
      {/* Top Row: A | ↗ */}
      <div
        style={{
          display: "flex",
          flex: 1,
          borderBottom: `${divider}px solid #000000`,
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#ff8a00",
            borderRight: `${divider}px solid #000000`,
            color: "#000000",
            fontFamily: "Space Grotesk",
            fontSize: letterSize,
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          A
        </div>
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#ffffff",
          }}
        >
          <svg
            width={arrowSize}
            height={arrowSize}
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M7 17L17 7M9 7H17V15"
              stroke="#000000"
              strokeWidth="3.2"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
          </svg>
        </div>
      </div>

      {/* Bottom Row: .CV | N */}
      <div
        style={{
          display: "flex",
          flex: 1,
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#141923",
            borderRight: `${divider}px solid #000000`,
            color: "#ffe566",
            fontFamily: "JetBrains Mono",
            fontSize: cvSize,
            fontWeight: 700,
            letterSpacing: "0.04em",
            lineHeight: 1,
          }}
        >
          .CV
        </div>
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#ffe566",
            color: "#000000",
            fontFamily: "Space Grotesk",
            fontSize: letterSize,
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          N
        </div>
      </div>
    </div>
  );
}
