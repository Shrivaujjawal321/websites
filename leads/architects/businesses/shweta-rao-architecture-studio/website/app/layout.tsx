import type { Metadata } from "next";
import { Prata, Asap } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const prata = Prata({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-prata",
  display: "swap",
});

const asap = Asap({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-asap",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shweta Rao Architecture Studio - Premium Architecture in Malviya Nagar",
  description:
    "16 years of architectural excellence in Malviya Nagar. Specializing in Heritage Conservation and Landscape Architecture. 86+ projects completed. Council of Architecture registered.",
  keywords: [
    "architecture",
    "Malviya Nagar architects",
    "heritage conservation",
    "landscape architecture",
    "Delhi NCR architecture",
    "Shweta Rao Architecture Studio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${prata.variable} ${asap.variable}`}>
      <body className="antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
