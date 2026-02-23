// file-conventions.md: not-found.tsx — custom 404 page for this route segment
// Server Component (no 'use client' needed — no interactivity)
import Link from "next/link";

export default function NotFound() {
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
      <div style={{ fontSize: "5rem" }}>🔍💔</div>
      <h1
        style={{
          fontFamily: "var(--font-fredoka), sans-serif",
          fontSize: "2.4rem",
          color: "#d63060",
          margin: 0,
        }}
      >
        404
      </h1>
      <p
        style={{
          fontSize: "1.2rem",
          color: "#c2697e",
          maxWidth: "320px",
          margin: "0.5rem 0",
        }}
      >
        หน้านี้หายไปแล้ว... เหมือนปุ่ม No 🏃‍♂️💨
      </p>
      <Link
        href="/"
        aria-label="กลับหน้าแรก"
        className="btn-yes"
        style={{
          marginTop: "1rem",
          background: "linear-gradient(135deg, #ff4081, #e91e63)",
          color: "white",
          textDecoration: "none",
          borderRadius: "50px",
          padding: "0.75rem 2rem",
          fontSize: "1rem",
          fontWeight: 700,
          minHeight: "48px",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "var(--font-nunito), sans-serif",
          animation: "none",
        }}
      >
        กลับบ้าน 💌
      </Link>
    </div>
  );
}
