import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Shweta Reddy Urban Designers - Premium Architecture",
  description: "Sustainable design that respects environment and culture. 25 years of excellence in landscape architecture, urban planning, and commercial spaces.",
  keywords: "architecture, urban design, landscape architecture, commercial spaces, educational spaces, sustainable design",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
