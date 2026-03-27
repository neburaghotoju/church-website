import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Divine Grace Global Ministry | Raising Kingdom Ambassadors",
  description: "Welcome to Divine Grace Global Ministry. Built on faith, hope, and love. Raising Kingdom Ambassadors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased h-full`}>
      <body className="flex flex-col min-h-full">
        <Navbar />
        <main className="flex-1 w-full bg-brand-white text-brand-blue dark:bg-brand-blue dark:text-brand-white transition-colors duration-300">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
