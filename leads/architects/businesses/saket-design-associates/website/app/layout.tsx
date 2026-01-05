import type { Metadata } from "next";
import { Abril_Fatface, Maven_Pro } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const abrilFatface = Abril_Fatface({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const mavenPro = Maven_Pro({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saket Design Associates - Premium Architecture & Design",
  description: "Innovative architectural solutions for modern living. 23 years of excellence in residential design, urban planning, and commercial spaces in Mayur Vihar, Delhi NCR.",
  keywords: "architecture, design, residential, commercial, urban planning, Mayur Vihar, Delhi NCR",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${abrilFatface.variable} ${mavenPro.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
