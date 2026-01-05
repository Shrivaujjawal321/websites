import type { Metadata } from "next";
import { Libre_Caslon_Text, PT_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const libreBaslon = Libre_Caslon_Text({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-heading",
});

const ptSans = PT_Sans({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Silhouette Associates | Healthcare Architecture & Heritage Conservation",
  description:
    "Silhouette Associates - 10 years of architectural excellence in Defence Colony. Specializing in Healthcare Architecture, Heritage Conservation, and Commercial Spaces.",
  keywords: [
    "architecture",
    "healthcare architecture",
    "heritage conservation",
    "commercial spaces",
    "Defence Colony",
    "Delhi NCR",
    "architects",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${libreBaslon.variable} ${ptSans.variable}`}>
      <body>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
