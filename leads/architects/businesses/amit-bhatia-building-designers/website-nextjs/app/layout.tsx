import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amit Bhatia Building Designers | Architecture & Design Excellence",
  description: "Transform your spaces with 14 years of architectural expertise. Specializing in residential design, interior architecture, urban planning & commercial spaces in Kalkaji, Delhi NCR.",
  keywords: "architecture, building design, residential design, commercial spaces, interior architecture, urban planning, Kalkaji, Delhi NCR",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans antialiased bg-neutral-950 text-white">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
