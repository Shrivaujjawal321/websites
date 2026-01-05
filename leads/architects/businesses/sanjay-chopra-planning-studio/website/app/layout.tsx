import type { Metadata } from "next";
import { Josefin_Slab, Sarabun } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const josefinSlab = Josefin_Slab({
  subsets: ["latin"],
  variable: "--font-josefin-slab",
  weight: ["300", "400", "600", "700"],
  display: "swap",
});

const sarabun = Sarabun({
  subsets: ["latin"],
  variable: "--font-sarabun",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sanjay Chopra Planning Studio | Healthcare Architecture in Gurugram DLF Phase 1",
  description: "Sanjay Chopra Planning Studio is a 20-year-old architecture firm in Gurugram DLF Phase 1 specializing in Healthcare Architecture and Residential Design. 92+ projects completed. Contact for free consultation.",
  keywords: "Gurugram DLF Phase 1 architects, healthcare architecture, residential design, hospitality design, architecture firm delhi, sanjay chopra planning studio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${josefinSlab.variable} ${sarabun.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
