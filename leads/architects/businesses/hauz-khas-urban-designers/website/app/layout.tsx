import type { Metadata } from "next";
import { Antic_Slab, Nunito_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const anticSlab = Antic_Slab({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-heading",
});

const nunitoSans = Nunito_Sans({
  weight: ["300", "400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Hauz Khas Urban Designers | Residential Design in Defence Colony | Architecture Firm",
  description: "Hauz Khas Urban Designers is a 22-year-old architecture firm in Defence Colony specializing in Residential Design and Landscape Architecture. 101+ projects completed. Contact for free consultation.",
  keywords: "Defence Colony architects, residential design, landscape architecture, educational spaces, architecture firm delhi, hauz khas urban designers",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${anticSlab.variable} ${nunitoSans.variable} font-body antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
