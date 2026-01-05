import type { Metadata } from "next";
import { Vollkorn, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const vollkorn = Vollkorn({
  subsets: ["latin"],
  variable: "--font-vollkorn",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Creative Architecture Studio | Hospitality Design in Preet Vihar",
  description: "Creative Architecture Studio is a 11-year-old architecture firm in Preet Vihar specializing in Hospitality Design and Educational Spaces. 96+ projects completed.",
  keywords: "Preet Vihar architects, hospitality design, educational spaces, healthcare architecture, architecture firm delhi",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${vollkorn.variable} ${inter.variable}`}>
      <body className="bg-deep-plum-950 text-gold-100 antialiased">
        <Navbar />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
