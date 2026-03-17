import type React from "react";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "HumanJobHunter - We Find and Apply for Jobs for You",
  description:
    "Real human tech professionals job search for you, align your credentials to the job role, and apply to jobs for you. 400+ Applications per month.",
  keywords: [
    "job search",
    "apply for jobs for me",
    "reverse recruiting",
    "job application service",
    "tech jobs",
    "software engineer jobs",
  ],
  openGraph: {
    title: "HumanJobHunter - We Find and Apply for Jobs for You",
    description:
      "Real human experts apply to 20 tech roles a day for you. No bots. Just interviews.",
    type: "website",
  },
  generator: "v0.app",
};

export const viewport = {
  themeColor: "#2563EB",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${plusJakarta.variable} ${inter.variable} font-sans antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
