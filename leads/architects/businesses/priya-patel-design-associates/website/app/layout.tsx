import type { Metadata } from "next";
import { Oranienbaum, Nunito_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const oranienbaum = Oranienbaum({
  weight: '400',
  subsets: ["latin"],
  variable: '--font-oranienbaum',
});

const nunitoSans = Nunito_Sans({
  weight: ['300', '400', '600', '700'],
  subsets: ["latin"],
  variable: '--font-nunito',
});

export const metadata: Metadata = {
  title: "Priya Patel Design Associates | Urban Planning in Defence Colony | Architecture Firm",
  description: "Priya Patel Design Associates is a 20-year-old architecture firm in Defence Colony specializing in Urban Planning and Residential Design. 45+ projects completed. Contact for free consultation.",
  keywords: "Defence Colony architects, urban planning, residential design, hospitality design, heritage conservation, architecture firm delhi, priya patel design associates",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${oranienbaum.variable} ${nunitoSans.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
