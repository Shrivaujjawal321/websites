import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Modern Architectural Services | Commercial Spaces in Model Town | Architecture Firm",
  description: "Modern Architectural Services is a 12-year-old architecture firm in Model Town specializing in Commercial Spaces and Healthcare Architecture. 106+ projects completed. Contact for free consultation.",
  keywords: "Model Town architects, commercial spaces, healthcare architecture, sustainable architecture, architecture firm delhi, modern architectural services",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
