import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EmergencyStrip from "@/components/layout/EmergencyStrip";
import { Analytics } from '@vercel/analytics/next';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tanaka Nursing Home | 30 Years of Clinical Excellence in Busia",
  description: "Tanaka Nursing Home is a Level 4 accredited private hospital in Busia Town, Kenya. Providing world-class healthcare services for over 30 years.",
  keywords: ["hospital", "Busia", "Kenya", "healthcare", "Tanaka Nursing Home", "nursing home", "Level 4 hospital"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className="antialiased">
        <EmergencyStrip />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
