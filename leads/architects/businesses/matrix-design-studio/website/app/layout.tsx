import type { Metadata } from "next";
import { Righteous, Asap } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const righteous = Righteous({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-righteous",
});

const asap = Asap({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-asap",
});

export const metadata: Metadata = {
  title: "Matrix Design Studio | Hospitality Design in Mayur Vihar | Architecture Firm",
  description:
    "Matrix Design Studio is a 22-year-old architecture firm in Mayur Vihar specializing in Hospitality Design and Sustainable Architecture. 47+ projects completed. Contact for free consultation.",
  keywords:
    "Mayur Vihar architects, hospitality design, sustainable architecture, residential design, architecture firm delhi, matrix design studio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${righteous.variable} ${asap.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-asap antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
