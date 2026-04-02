import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LenisProvider from "@/components/providers/LenisProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Ultimate Fire Protection | Commercial Fire Suppression & Sprinkler Systems — Hamilton, ON",
  description: "Commercial fire suppression and sprinkler system installation, maintenance, and inspection. Serving Hamilton, Kitchener, Toronto and surrounding areas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`} style={{ background: "#0a0a0a" }}>
      <head>
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=neue-machina@800,700&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col" style={{ background: "#0a0a0a", color: "#ffffff" }}>
        <LenisProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
