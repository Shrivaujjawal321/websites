import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Saket Design Consultancy | Modern Contemporary Architecture in South Extension",
  description: "Saket Design Consultancy is a 19-year-old architecture firm in South Extension specializing in Commercial Spaces and Sustainable Architecture. 80+ projects completed. Contact for free consultation.",
  keywords: "South Extension architects, commercial spaces, sustainable architecture, urban planning, heritage conservation, architecture firm delhi, saket design consultancy",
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
