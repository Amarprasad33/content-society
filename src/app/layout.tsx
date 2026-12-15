import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import "./globals.css";
import Provider from "@/providers/providers";
import { SiteNav } from "@/components/site-nav";
import { Toaster } from "@/components/ui/toaster";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});
// The revamp's typeface. Variable weight plus the optical-size axis, so large
// headlines get Inter Display's tighter shapes without a second font file.
const inter = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-inter-var",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Content Society",
  description: "Made by Amar Prasad",
  openGraph: {
    title: "Content Society",
    description: "Made by Amar Prasad",
    url: "https://content-society.vercel.app/",
    siteName: "Content Society",
    images: [
      {
        url: "https://content-society.vercel.app/og-img.png",
        width: 1200,
        height: 630,
        alt: "Content Society preview image",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Content Society",
    description: "Made by Amar Prasad",
    images: ["https://content-society.vercel.app/og-img.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} antialiased min-h-screen relative`}
      >
        <Provider>
          <SiteNav />
          {/*
            No page-wide Suspense here: it made every page stream in hidden
            behind a "Loading..." fallback, which also broke #anchor links.
            Pages that suspend own their boundaries (see the landing page).
          */}
          <main>{children}</main>
          <Toaster />
        </Provider>
      </body>
    </html>
  );
}
