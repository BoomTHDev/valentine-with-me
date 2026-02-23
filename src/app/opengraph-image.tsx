// metadata.md: use ImageResponse from 'next/og' (NOT @vercel/og)
// Run on Node.js runtime (default) — NOT edge
import { ImageResponse } from "next/og";

export const alt = "Will You Be My Valentine? 💌";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(135deg, #ffe4e9 0%, #ffb3d1 50%, #ff8fb1 100%)",
        fontFamily: "sans-serif",
      }}
    >
      {/* Card */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(255,255,255,0.85)",
          borderRadius: "32px",
          border: "3px solid rgba(255,143,177,0.5)",
          padding: "60px 80px",
          boxShadow: "0 20px 80px rgba(255,64,129,0.3)",
        }}
      >
        <div style={{ fontSize: 100, marginBottom: 24, display: "flex" }}>
          💌
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: "bold",
            color: "#d63060",
            marginBottom: 16,
            display: "flex",
          }}
        >
          Will You Be My
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: "bold",
            color: "#ff4081",
            marginBottom: 32,
            display: "flex",
          }}
        >
          Valentine? 💕
        </div>
        <div
          style={{
            display: "flex",
            gap: 24,
            fontSize: 40,
          }}
        >
          💗 💝 💘 💓 💞
        </div>
      </div>
    </div>,
    { ...size },
  );
}
