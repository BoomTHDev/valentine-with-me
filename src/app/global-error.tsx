// error-handling.md: global-error.tsx — catches errors in root layout.
// MUST include <html> and <body> tags (root layout is bypassed when this renders).
"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[GlobalError]", error);
  }, [error]);

  return (
    <html lang="th">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
          background: "linear-gradient(135deg, #ffe4e9, #ffb3d1)",
          gap: "1rem",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <div style={{ fontSize: "4rem" }} aria-hidden="true">
          💔
        </div>
        <h1 style={{ color: "#d63060", fontSize: "1.8rem" }}>
          Something went seriously wrong…
        </h1>
        <p style={{ color: "#c2697e" }}>
          เกิดข้อผิดพลาดร้ายแรง กรุณาลองใหม่อีกครั้ง
        </p>
        <button
          onClick={reset}
          aria-label="ลองใหม่"
          style={{
            background: "linear-gradient(135deg,#ff4081,#e91e63)",
            color: "white",
            border: "none",
            borderRadius: "50px",
            padding: "0.75rem 2rem",
            fontSize: "1rem",
            fontWeight: 700,
            cursor: "pointer",
            minHeight: "48px",
          }}
        >
          ลองใหม่ 💖
        </button>
      </body>
    </html>
  );
}
