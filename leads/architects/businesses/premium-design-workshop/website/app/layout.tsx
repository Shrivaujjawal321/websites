import type { Metadata } from "next";
import { Literata, Lexend } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const literata = Literata({
  subsets: ["latin"],
  variable: "--font-literata",
  display: "swap",
});

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Premium Design Workshop | Sustainable Architecture in Vasant Vihar",
  description: "Premium Design Workshop is a 20-year-old architecture firm in Vasant Vihar specializing in Sustainable Architecture and Commercial Spaces. 74+ projects completed. Contact for free consultation.",
  keywords: "Vasant Vihar architects, sustainable architecture, commercial spaces, urban planning, heritage conservation, architecture firm delhi, premium design workshop",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${literata.variable} ${lexend.variable}`}>
      <body className="font-body antialiased bg-white text-glaucous-dark">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
