import type { Metadata } from "next";
import { Bitter, Cabin } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const bitter = Bitter({
  subsets: ["latin"],
  variable: "--font-bitter",
  display: "swap",
});

const cabin = Cabin({
  subsets: ["latin"],
  variable: "--font-cabin",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Contemporary Planning Consultants | Sustainable Architecture in Mayur Vihar",
  description: "Contemporary Planning Consultants is a 24-year-old architecture firm in Mayur Vihar specializing in Sustainable Architecture and Hospitality Design. 47+ projects completed.",
  keywords: "Mayur Vihar architects, sustainable architecture, hospitality design, architecture firm delhi, contemporary planning consultants",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${bitter.variable} ${cabin.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
