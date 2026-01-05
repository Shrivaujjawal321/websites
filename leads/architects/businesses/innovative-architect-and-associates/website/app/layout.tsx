import type { Metadata } from "next";
import { Alfa_Slab_One, Exo_2 } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const alfaSlabOne = Alfa_Slab_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-heading",
});

const exo2 = Exo_2({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Innovative Architect & Associates | Educational Spaces in Shahdara | Architecture Firm",
  description: "Innovative Architect & Associates is a 10-year-old architecture firm in Shahdara specializing in Educational Spaces and Interior Architecture. 49+ projects completed. Contact for free consultation.",
  keywords: ["Shahdara architects", "educational spaces", "interior architecture", "hospitality design", "architecture firm delhi", "innovative architect & associates"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${alfaSlabOne.variable} ${exo2.variable} antialiased`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
