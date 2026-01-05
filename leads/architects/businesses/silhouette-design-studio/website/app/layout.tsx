import type { Metadata } from "next";
import { Rozha_One, Encode_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const rozhaOne = Rozha_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-rozha",
  display: "swap",
});

const encodeSans = Encode_Sans({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-encode",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Silhouette Design Studio | Architectural Excellence",
  description: "Heritage Conservation, Hospitality Design, Interior Architecture, Healthcare Architecture in Punjabi Bagh. 19 years of architectural excellence.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${rozhaOne.variable} ${encodeSans.variable}`}>
      <body className="font-sans antialiased bg-white text-gray-900">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
