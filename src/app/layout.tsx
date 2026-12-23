import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://autonova-lab.local"),
  title: {
    default: "AutoNova Lab · AI Automated Electric Car — Robotics & AI Internship",
    template: "%s · AutoNova Lab",
  },
  description:
    "Interactive Robotics Technology & AI internship portfolio for M Kishan Sai (Innomentis, Bengaluru): drive a browser-based AI electric car simulator, master 24 robotics/AI/EV lessons, explore the build, and verify certificate INN-RAI-2026-KS001.",
  keywords: [
    "Robotics internship",
    "Artificial Intelligence",
    "AI electric car",
    "self-driving simulator",
    "Innomentis Bengaluru",
    "M Kishan Sai",
    "sensor fusion",
    "path planning",
    "EV powertrain",
    "STEM education",
  ],
  authors: [{ name: SITE.intern }],
  openGraph: {
    title: "AutoNova Lab · Robotics × AI × EV",
    description:
      "Build, drive and understand an AI automated Electric car — interactive simulator, curriculum and verified internship certificate.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Inter:wght@400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,500;1,600;1,700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-ink-950 font-sans text-slate-200">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-nova-400 focus:px-4 focus:py-2 focus:font-semibold focus:text-ink-950"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="min-h-screen">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
