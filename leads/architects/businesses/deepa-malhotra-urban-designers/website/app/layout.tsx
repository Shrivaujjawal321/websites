import type { Metadata } from "next";
import { Outfit, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Deepa Malhotra Urban Designers - Premium Architecture in Karol Bagh",
  description: "Creating spaces that blend functionality with aesthetic appeal. Commercial Spaces, Residential Design, Hospitality Design, Landscape Architecture. 10 years of architectural excellence.",
  keywords: "architecture, urban design, Karol Bagh, Delhi, residential design, commercial spaces, hospitality design, landscape architecture",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${outfit.variable} ${sourceSans.variable}`}>
      <body className="bg-midnight-950 text-steel-100 antialiased">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
