import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amit Agarwal Building Designers | Premium Architecture & Sustainable Design",
  description:
    "Leading architectural firm in Nehru Place, Delhi NCR. Specializing in Hospitality Design and Sustainable Architecture. 15+ years of excellence, 36+ projects delivered.",
  keywords:
    "architecture, building design, sustainable architecture, hospitality design, Delhi NCR, Nehru Place, green architecture",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${outfit.variable}`}>
      <body className="font-sans bg-neutral-950 text-white antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
