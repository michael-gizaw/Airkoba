import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import localFont from "next/font/local";
import "./globals.css";

// All fonts are self-hosted so route compilation never waits on a network
// fetch (next/font/google could stall for ~100s on a cold/flaky connection).
// Geist Sans/Mono come from the `geist` package; Fraunces is bundled locally.
const fraunces = localFont({
  variable: "--font-fraunces",
  display: "swap",
  src: [
    {
      path: "./fonts/fraunces-normal.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "./fonts/fraunces-italic.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
});

export const metadata: Metadata = {
  title: "Airkoba",
  description:
    "Airkoba is a study tool where you board a virtual flight and lock in for the whole ride, the flight time is your study session",
};

// Declare the dark scheme at the document level (emits
// <meta name="color-scheme" content="dark">). Without this the browser's
// first paint of a new/background tab uses its default white canvas until
// the CSS is applied, which shows as a white flash that only clears on a
// repaint (e.g. switching tabs away and back).
export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#05070f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} ${fraunces.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
