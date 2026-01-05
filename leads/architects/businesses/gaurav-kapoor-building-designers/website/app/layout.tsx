import type { Metadata } from "next";
import { Bebas_Neue, Barlow } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
});

const barlow = Barlow({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-barlow",
});

export const metadata: Metadata = {
  title: "Gaurav Kapoor Building Designers | Residential Design in Saket | Architecture Firm",
  description: "Gaurav Kapoor Building Designers is a 16-year-old architecture firm in Saket specializing in Residential Design and Healthcare Architecture. 118+ projects completed. Contact for free consultation.",
  keywords: ["Saket architects", "residential design", "healthcare architecture", "sustainable architecture", "architecture firm delhi", "gaurav kapoor building designers"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bebasNeue.variable} ${barlow.variable} font-sans antialiased bg-charcoal text-smoke`}
      >
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
