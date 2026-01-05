import type { Metadata } from "next";
import { Spectral, Assistant } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const spectral = Spectral({
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-spectral",
  display: "swap",
});

const assistant = Assistant({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-assistant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Premium Construction Consultants - Timeless Architecture",
  description:
    "Premium Construction Consultants - Interior Architecture, Landscape Architecture in Hauz Khas. 21 years of architectural excellence.",
  keywords:
    "architecture, construction consultants, interior architecture, landscape architecture, Hauz Khas, Delhi NCR",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spectral.variable} ${assistant.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
