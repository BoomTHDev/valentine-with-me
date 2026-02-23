import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";

// font.md: use next/font with display:'swap' and explicit subsets — zero layout shift
// ui-ux-pro-max typography.csv Row 6: "Playful Creative" — Fredoka + Nunito
// "playful, friendly, fun, creative, warm, approachable" — perfect for Valentine
const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

// metadata.md: viewport must be exported separately (not inside metadata) for streaming support
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ff4081",
};

// metadata.md: rich static metadata for SEO + social sharing
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL ?? "https://localhost:3000",
  ),
  title: "Will You Be My Valentine? 💌",
  description: "มีเรื่องสำคัญอยากถามคุณ... กด Yes เท่านั้นนะ 💕",
  keywords: ["valentine", "Valentine's Day", "will you be my valentine"],
  openGraph: {
    title: "Will You Be My Valentine? 💌",
    description: "มีเรื่องสำคัญอยากถามคุณ... กด Yes เท่านั้นนะ 💕",
    type: "website",
    locale: "th_TH",
  },
  twitter: {
    card: "summary_large_image",
    title: "Will You Be My Valentine? 💌",
    description: "มีเรื่องสำคัญอยากถามคุณ... กด Yes เท่านั้นนะ 💕",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={`${fredoka.variable} ${nunito.variable}`}>
        {children}
      </body>
    </html>
  );
}
