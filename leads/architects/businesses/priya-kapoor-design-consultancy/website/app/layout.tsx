import type { Metadata } from "next";
import { Antic_Didone, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const anticDidone = Antic_Didone({
  weight: ['400'],
  subsets: ["latin"],
  variable: '--font-antic-didone',
});

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ["latin"],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: "Priya Kapoor Design Consultancy - Sustainable Green Architecture",
  description: "Premium architectural design consultancy specializing in Interior Architecture, Landscape Architecture, Educational Spaces, and Sustainable Architecture in Vasant Vihar, Delhi NCR. 23 years of excellence.",
  keywords: "architecture, interior design, landscape architecture, sustainable design, Delhi NCR, Vasant Vihar",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anticDidone.variable} ${poppins.variable}`}>
      <body className="font-body bg-stone-50 text-rifle-dark antialiased">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
