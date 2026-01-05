import type { Metadata } from "next";
import { Merriweather, Work_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-heading",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pooja Verma Design & Build - Premium Architecture Services",
  description:
    "Innovative architectural solutions for modern living challenges. Specializing in Landscape Architecture and Hospitality Design in Karol Bagh, Delhi NCR. 23 years of excellence.",
  keywords:
    "architecture, design, landscape architecture, hospitality design, Delhi NCR, Karol Bagh, interior design, urban planning",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${merriweather.variable} ${workSans.variable}`}>
      <body className="font-body bg-sepia-50 text-sepia-900">
        <Navbar />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
