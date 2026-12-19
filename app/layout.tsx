import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./globals.css";

// Use the production hostname on Vercel, including in preview builds.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: new URL(domain ? "https://" + domain : "http://localhost:" + (process.env.PORT || "3000")),
  title: {
    default: "Hashim — Software Developer | .NET Backend Development",
    template: "%s — Hashim, Software Developer",
  },
  description: "Hashim is a Software Developer in Najaf, Iraq, specializing in .NET backends. Explore his projects in transaction safety, API security, and data integrity.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
