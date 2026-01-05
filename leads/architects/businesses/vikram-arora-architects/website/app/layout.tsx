import type { Metadata } from "next";
import { DM_Serif_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dm-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vikram Arora Architects | Hospitality Design in Paschim Vihar",
  description:
    "Vikram Arora Architects is a 18-year-old architecture firm in Paschim Vihar specializing in Hospitality Design and Educational Spaces. 119+ projects completed. Contact for free consultation.",
  keywords:
    "Paschim Vihar architects, hospitality design, educational spaces, sustainable architecture, healthcare architecture, architecture firm delhi, vikram arora architects",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSerif.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
