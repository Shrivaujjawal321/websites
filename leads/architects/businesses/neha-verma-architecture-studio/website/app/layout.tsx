import type { Metadata } from "next";
import { Domine, Open_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const domine = Domine({
  subsets: ["latin"],
  variable: "--font-domine",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Neha Verma Architecture Studio | Landscape Architecture in Connaught Place | Architecture Firm",
  description: "Neha Verma Architecture Studio is a 13-year-old architecture firm in Connaught Place specializing in Landscape Architecture and Educational Spaces. 60+ projects completed. Contact for free consultation.",
  keywords: ["Connaught Place architects", "landscape architecture", "educational spaces", "architecture firm delhi", "neha verma architecture studio"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${domine.variable} ${openSans.variable}`}>
      <body className="font-sans antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
