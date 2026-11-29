import "./globals.css";
import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Noto_Sans_Old_North_Arabian } from "next/font/google";
import { NotFoundView } from "@/components/NotFoundView";

// Unmatched URLs skip every layout, so this page brings its own fonts and styles.
const plex = IBM_Plex_Sans_Arabic({ variable: "--font-plex", subsets: ["arabic", "latin"], weight: ["300", "400", "600"], display: "swap" });
const dadan = Noto_Sans_Old_North_Arabian({ variable: "--font-dadan", subsets: ["old-north-arabian"], weight: "400", display: "swap" });

export const metadata: Metadata = { title: "طريق لم يُنحت بعد — توسّم", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="ar" dir="rtl" className={`${plex.variable} ${dadan.variable} antialiased`}>
      <body>
        <NotFoundView />
      </body>
    </html>
  );
}
