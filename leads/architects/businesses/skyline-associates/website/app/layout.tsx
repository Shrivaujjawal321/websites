import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Skyline Associates | Healthcare Architecture in Pitampura | Architecture Firm",
  description: "Skyline Associates is a 11-year-old architecture firm in Pitampura specializing in Healthcare Architecture and Interior Architecture. 29+ projects completed. Contact for free consultation.",
  keywords: "Pitampura architects, healthcare architecture, interior architecture, landscape architecture, architecture firm delhi, skyline associates",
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
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
