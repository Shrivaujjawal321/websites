import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Greater Kailash Architectural Services | Commercial Spaces in Defence Colony | Architecture Firm",
  description: "Greater Kailash Architectural Services is a 8-year-old architecture firm in Defence Colony specializing in Commercial Spaces and Landscape Architecture. 77+ projects completed. Contact for free consultation.",
  keywords: "Defence Colony architects, commercial spaces, landscape architecture, architecture firm delhi, greater kailash architectural services",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
