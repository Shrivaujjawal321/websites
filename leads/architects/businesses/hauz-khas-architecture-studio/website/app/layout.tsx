import type { Metadata } from "next";
import { Spectral, Jost } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const spectral = Spectral({
  weight: ["400", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-spectral",
});

const jost = Jost({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-jost",
});

export const metadata: Metadata = {
  title: "Hauz Khas Architecture Studio - Premium Architecture",
  description: "Commercial Spaces, Healthcare Architecture, Interior Architecture in Vasant Vihar. 13 years of architectural excellence.",
  keywords: "architecture, design, commercial spaces, healthcare architecture, interior architecture, Delhi NCR",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${spectral.variable} ${jost.variable} antialiased`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
