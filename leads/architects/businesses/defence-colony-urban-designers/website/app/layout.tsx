import type { Metadata } from "next";
import { Sora, Mulish } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const mulish = Mulish({
  subsets: ["latin"],
  variable: "--font-mulish",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Defence Colony Urban Designers | Hospitality Design in Connaught Place | Architecture Firm",
  description: "Defence Colony Urban Designers is a 14-year-old architecture firm in Connaught Place specializing in Hospitality Design and Sustainable Architecture. 82+ projects completed. Contact for free consultation.",
  keywords: "Connaught Place architects, hospitality design, sustainable architecture, commercial spaces, healthcare architecture, architecture firm delhi, defence colony urban designers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sora.variable} ${mulish.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
