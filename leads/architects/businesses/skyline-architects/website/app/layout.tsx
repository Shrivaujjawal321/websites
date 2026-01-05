import type { Metadata } from "next";
import { Karla, Special_Elite } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const karla = Karla({
  subsets: ["latin"],
  variable: "--font-karla",
  display: "swap",
});

const specialElite = Special_Elite({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-special-elite",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Skyline Architects | Commercial Spaces, Hospitality Design, Educational Spaces",
  description: "Skyline Architects specializing in Commercial Spaces, Hospitality Design, and Educational Spaces in South Extension, Delhi NCR. 14 years of architectural excellence with 123+ completed projects.",
  keywords: "architects, architecture, commercial spaces, hospitality design, educational spaces, South Extension, Delhi, interior design",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${karla.variable} ${specialElite.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
