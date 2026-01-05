import type { Metadata } from "next";
import { Italiana, Karla } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const italiana = Italiana({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-italiana",
});

const karla = Karla({
  subsets: ["latin"],
  variable: "--font-karla",
});

export const metadata: Metadata = {
  title: "Nikhil Jain Design Associates | Residential Design in Hauz Khas | Architecture Firm",
  description: "Nikhil Jain Design Associates is a 9-year-old architecture firm in Hauz Khas specializing in Residential Design and Healthcare Architecture. 101+ projects completed. Contact for free consultation.",
  keywords: "Hauz Khas architects, residential design, healthcare architecture, landscape architecture, commercial spaces, architecture firm delhi, nikhil jain design associates",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${italiana.variable} ${karla.variable} font-karla antialiased`}>
        <Navbar />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
