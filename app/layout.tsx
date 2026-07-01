import type { Metadata } from "next";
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
    "Study your way to cloud nine with Airkoba, where focus goes global and thousands of students are locked in right now",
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
