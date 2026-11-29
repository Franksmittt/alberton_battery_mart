import type { Metadata } from "next";
import type { CSSProperties } from "react";
import StudioGate from "@/components/studio/StudioGate";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
  title: "Studio | Alberton Battery Mart",
};

/**
 * Studio fonts are loaded via stylesheet at runtime instead of next/font.
 * next/font/google fetches CSS at build time and can fail on cold Vercel
 * builds when Google Fonts parsing returns null (unrelated to customer pages).
 */
const STUDIO_FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;600;700;800;900&family=Montserrat:ital,wght@0,300;0,400;0,500;0,700;0,800;0,900;1,400&family=Oswald:wght@500;700&family=Poppins:wght@500;700;800&family=Teko:wght@500;700&display=swap";

const studioFontVars = {
  "--font-montserrat": "'Montserrat', sans-serif",
  "--font-bebas": "'Bebas Neue', sans-serif",
  "--font-oswald": "'Oswald', sans-serif",
  "--font-inter": "'Inter', sans-serif",
  "--font-poppins": "'Poppins', sans-serif",
  "--font-teko": "'Teko', sans-serif",
} as CSSProperties;

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href={STUDIO_FONT_HREF} />
      <div style={studioFontVars}>
        <StudioGate>{children}</StudioGate>
      </div>
    </>
  );
}
