import type { Metadata } from "next";
import { Volkhov, Mulish } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const volkhov = Volkhov({
  weight: ['400', '700'],
  subsets: ["latin"],
  variable: '--font-heading',
});

const mulish = Mulish({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ["latin"],
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: "Nehru Place Interior Architects | Urban Planning in Kalkaji | Architecture Firm",
  description: "Nehru Place Interior Architects is a 20-year-old architecture firm in Kalkaji specializing in Urban Planning and Healthcare Architecture. 113+ projects completed. Contact for free consultation.",
  keywords: "Kalkaji architects, urban planning, healthcare architecture, hospitality design, educational spaces, architecture firm delhi, nehru place interior architects",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${volkhov.variable} ${mulish.variable} antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
