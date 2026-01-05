import type { Metadata } from "next";
import { Alegreya, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const alegreya = Alegreya({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const sourceSans3 = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ritu Gupta Design Workshop - Premium Architecture Services",
  description: "Ritu Gupta Design Workshop specializes in Residential Design, Hospitality Design, Landscape Architecture, and Sustainable Architecture in Rajouri Garden, Delhi NCR. 19 years of architectural excellence.",
  keywords: "architecture, residential design, hospitality design, landscape architecture, sustainable architecture, Rajouri Garden, Delhi NCR",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${alegreya.variable} ${sourceSans3.variable}`}>
      <body className="font-body antialiased bg-white text-wenge-dark">
        <Navbar />
        <main className="min-h-screen pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
