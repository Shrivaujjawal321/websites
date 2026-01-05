import type { Metadata } from "next";
import { Bitter, Hind } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const bitter = Bitter({
  subsets: ["latin"],
  variable: "--font-bitter",
  display: "swap",
});

const hind = Hind({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hind",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saket Construction Consultants | Sustainable Architecture in Malviya Nagar",
  description:
    "Saket Construction Consultants is a 11-year-old architecture firm in Malviya Nagar specializing in Sustainable Architecture and Landscape Architecture. 126+ projects completed.",
  keywords: [
    "Malviya Nagar architects",
    "sustainable architecture",
    "landscape architecture",
    "heritage conservation",
    "architecture firm delhi",
    "saket construction consultants",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bitter.variable} ${hind.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
