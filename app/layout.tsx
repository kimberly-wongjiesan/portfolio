import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kimberly Wong",
  description:
    "Founder-mind PM, AI-native execution. PM building at the intersection of 0→1 product and AI-native execution.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body
        className={`${inter.variable} bg-background font-sans text-foreground antialiased`}
      >
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
