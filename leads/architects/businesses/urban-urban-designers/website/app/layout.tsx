import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Urban Urban Designers - Premium Architecture",
  description: "Urban Urban Designers - Landscape Architecture, Heritage Conservation, Commercial Spaces in Greater Kailash. 25 years of architectural excellence.",
  keywords: "architecture, urban design, landscape architecture, heritage conservation, commercial spaces, Greater Kailash, Delhi NCR",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {/* Grain texture overlay */}
        <div className="grain-overlay"></div>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
