import type { Metadata } from "next";
import { Lexend, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Greater Kailash Design Workshop | Architecture Firm in Defence Colony",
  description: "Greater Kailash Design Workshop is a 16-year-old architecture firm in Defence Colony specializing in Landscape Architecture and Healthcare Architecture. 67+ projects completed. Contact for free consultation.",
  keywords: "Defence Colony architects, landscape architecture, healthcare architecture, residential design, architecture firm delhi, greater kailash design workshop",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lexend.variable} ${dmSans.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
