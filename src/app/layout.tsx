import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { MotionProvider } from "@/components/ui/MotionProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  title: {
    default: "Mohamed Khames — Frontend Developer | React & Next.js",
    template: "%s | Mohamed Khames",
  },
  description:
    "Mohamed Khames is a Frontend Developer based in Cairo, Egypt, working with React, Tailwind CSS, TypeScript, and Next.js.",
  keywords: [
    "Mohamed Khames",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Tailwind CSS",
    "Web Developer",
    "Cairo Egypt",
    "UI Developer",
  ],
  authors: [{ name: "Mohamed Khames" }],
  creator: "Mohamed Khames",
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Mohamed Khames Portfolio",
    title: "Mohamed Khames — Frontend Developer | React & Next.js",
    description:
      "Frontend Developer based in Cairo, Egypt, working with React, Tailwind CSS, TypeScript, and Next.js.",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mohamed Khames — Frontend Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Khames — Frontend Developer",
    description:
      "Frontend Developer based in Cairo, Egypt, working with React, Tailwind CSS, TypeScript, and Next.js.",
    images: ["/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#020817",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetBrainsMono.variable} scroll-smooth`}>
      <body className="bg-slate-950 text-slate-300 antialiased">
        <MotionProvider>
          <CustomCursor />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
