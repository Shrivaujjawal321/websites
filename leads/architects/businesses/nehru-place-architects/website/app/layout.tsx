import type { Metadata } from "next";
import { Philosopher, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const philosopher = Philosopher({
  weight: ['400', '700'],
  subsets: ["latin"],
  variable: "--font-philosopher",
});

const sourceSans = Source_Sans_3({
  weight: ['300', '400', '600', '700'],
  subsets: ["latin"],
  variable: "--font-source-sans",
});

export const metadata: Metadata = {
  title: "Nehru Place Architects | Educational Spaces in Preet Vihar | Architecture Firm",
  description: "Nehru Place Architects is a 15-year-old architecture firm in Preet Vihar specializing in Educational Spaces and Heritage Conservation. 99+ projects completed. Contact for free consultation.",
  keywords: "Preet Vihar architects, educational spaces, heritage conservation, hospitality design, interior architecture, architecture firm delhi, nehru place architects",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${philosopher.variable} ${sourceSans.variable} font-sourceSans antialiased bg-ocean-light text-ocean-900`}
      >
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
