import type { Metadata } from "next";
import { Cormorant_Garamond, Nunito } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const nunito = Nunito({
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Urban Design Workshop | Sustainable Architecture in Saket | Architecture Firm",
  description: "Urban Design Workshop is a 19-year-old architecture firm in Saket specializing in Sustainable Architecture and Healthcare Architecture. 100+ projects completed. Contact for free consultation.",
  keywords: "Saket architects, sustainable architecture, healthcare architecture, interior architecture, hospitality design, architecture firm delhi, urban design workshop",
  authors: [{ name: "Urban Design Workshop" }],
  openGraph: {
    title: "Urban Design Workshop | Sustainable Architecture in Saket",
    description: "Creating spaces that blend functionality with aesthetic appeal. 19 years of architectural excellence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${nunito.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
