// error-handling.md: error.tsx MUST be a Client Component
"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the actual error for debugging — never expose to UI
    console.error("[ErrorBoundary]", error);
  }, [error]);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "var(--font-nunito), sans-serif",
        background:
          "linear-gradient(135deg, #ffe4e9 0%, #ffb3d1 60%, #ff8fb1 100%)",
        gap: "1rem",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <div style={{ fontSize: "4rem" }} aria-hidden="true">
        💔
      </div>
      <h2
        style={{
          fontFamily: "var(--font-fredoka), sans-serif",
          fontSize: "2rem",
          color: "#d63060",
        }}
      >
        โอ้ย! มีบางอย่างผิดพลาด 😢
      </h2>
      <p style={{ color: "#c2697e", fontSize: "1rem", maxWidth: "320px" }}>
        เกิดข้อผิดพลาดที่ไม่คาดคิด กด Try Again เพื่อลองใหม่นะ
      </p>
      <button
        onClick={reset}
        aria-label="ลองอีกครั้ง"
        style={{
          marginTop: "1rem",
          background: "linear-gradient(135deg, #ff4081, #e91e63)",
          color: "white",
          border: "none",
          borderRadius: "50px",
          padding: "0.75rem 2rem",
          fontSize: "1rem",
          fontWeight: 700,
          cursor: "pointer",
          minHeight: "48px",
          fontFamily: "var(--font-nunito), sans-serif",
        }}
      >
        ลองอีกครั้ง 💖
      </button>
    </div>
  );
}
