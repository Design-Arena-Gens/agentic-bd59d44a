import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });
const bebasNeue = Bebas_Neue({ subsets: ["latin"], weight: "400", display: "swap" });

export const metadata: Metadata = {
  title: "Valasys Media UAE – Instagram Story Prompt",
  description:
    "Build a high-conversion, meme-inspired Instagram Story brief for Valasys Media UAE's ad strategy services."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} relative min-h-screen overflow-x-hidden bg-[#050510] text-white`}>
        <div
          className={`${bebasNeue.className} absolute inset-0 pointer-events-none select-none text-[18vw] leading-none opacity-[0.02]`}
        >
          ADS
        </div>
        <div className="relative z-10 min-h-screen">{children}</div>
      </body>
    </html>
  );
}
