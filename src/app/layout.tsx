import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { GeistSans } from "geist/font/sans";
import { AppProviders } from "@/components/layout/AppProviders";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Geaux337 — Things to do in Lafayette",
    template: "%s — Geaux337",
  },
  description:
    "Discover what's happening in Lafayette and Acadiana — today, tonight, this weekend, and any day you pick.",
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8F3" },
    { media: "(prefers-color-scheme: dark)", color: "#111114" },
  ],
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable} suppressHydrationWarning>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
