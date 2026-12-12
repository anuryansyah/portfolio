"use client";

import * as React from "react";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  React.useEffect(() => {
    console.error("Global root error boundary caught:", error);
  }, [error]);

  return (
    <html lang="id">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#fffbf5",
          color: "#000000",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "24px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            maxWidth: "520px",
            border: "2px solid #000000",
            backgroundColor: "#ffffff",
            boxShadow: "8px 8px 0px #000000",
            padding: "32px",
          }}
        >
          <div
            style={{
              display: "inline-block",
              backgroundColor: "#be123c",
              color: "#ffffff",
              border: "2px solid #000000",
              padding: "6px 14px",
              fontWeight: 900,
              fontSize: "12px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}
          >
            SHEET 500 // CRITICAL SYSTEM ERROR
          </div>
          <h1
            style={{
              fontSize: "32px",
              fontWeight: 900,
              margin: "0 0 12px 0",
              lineHeight: 1.1,
            }}
          >
            Terjadi Kesalahan Sistem
          </h1>
          <p
            style={{
              fontSize: "14px",
              color: "#525252",
              margin: "0 0 24px 0",
              lineHeight: 1.6,
            }}
          >
            Root layout mengalami gangguan tak terduga. Tekan tombol di bawah
            untuk memuat ulang aplikasi.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              cursor: "pointer",
              backgroundColor: "#ff8a00",
              color: "#000000",
              border: "2px solid #000000",
              boxShadow: "4px 4px 0px #000000",
              padding: "12px 22px",
              fontWeight: 900,
              fontSize: "13px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Coba Lagi
          </button>
        </div>
      </body>
    </html>
  );
}
