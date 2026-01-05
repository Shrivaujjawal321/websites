import type { Metadata } from "next";
import { Eczar, Cabin } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const eczar = Eczar({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const cabin = Cabin({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Premium Planning Consultants - Architecture & Design Excellence",
  description: "Premium Planning Consultants specializes in Landscape Architecture, Healthcare Architecture, and Hospitality Design. Based in Karol Bagh, Delhi NCR. 24 years of excellence.",
  keywords: ["architecture", "planning", "design", "landscape architecture", "healthcare architecture", "hospitality design", "Delhi NCR", "Karol Bagh"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${eczar.variable} ${cabin.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
