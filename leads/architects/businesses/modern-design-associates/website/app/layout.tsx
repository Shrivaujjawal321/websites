import type { Metadata } from "next";
import { Sanchez, Ruda } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const sanchez = Sanchez({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-sanchez",
  display: "swap",
});

const ruda = Ruda({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-ruda",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Modern Design Associates | Educational Spaces in Green Park | Architecture Firm",
  description: "Modern Design Associates is a 24-year-old architecture firm in Green Park specializing in Educational Spaces and Sustainable Architecture. 72+ projects completed. Contact for free consultation.",
  keywords: ["Green Park architects", "educational spaces", "sustainable architecture", "architecture firm delhi", "modern design associates"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sanchez.variable} ${ruda.variable}`}>
      <body className="font-ruda antialiased bg-white text-dark">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
