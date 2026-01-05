import type { Metadata } from "next";
import { Libre_Baskerville, Rubik } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const libreBaskerville = Libre_Baskerville({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-heading",
});

const rubik = Rubik({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Nikhil Malhotra Urban Designers | Award-Winning Architecture Firm",
  description:
    "Creating spaces that blend functionality with aesthetic appeal. Nikhil Malhotra Urban Designers - 15 years of architectural excellence in Green Park, Delhi NCR.",
  keywords: [
    "architecture",
    "urban design",
    "hospitality design",
    "heritage conservation",
    "Green Park architects",
    "Delhi NCR",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${libreBaskerville.variable} ${rubik.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
