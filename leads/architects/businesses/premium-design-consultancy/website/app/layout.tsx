import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Premium Design Consultancy - Transforming Spaces with Minimalist Design",
  description: "Premium Design Consultancy offers expert architectural services including Educational Spaces, Commercial Spaces, Healthcare Architecture, and Heritage Conservation in Vasant Vihar. 19 years of excellence.",
  keywords: "architecture, design, educational spaces, commercial spaces, healthcare architecture, heritage conservation, Vasant Vihar, Delhi NCR",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${outfit.variable}`}>
      <body className={`${outfit.className} antialiased bg-white text-gray-900`}>
        {children}
      </body>
    </html>
  );
}
