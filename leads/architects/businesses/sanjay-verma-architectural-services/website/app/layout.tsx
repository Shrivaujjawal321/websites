import type { Metadata } from "next";
import { Neuton, Chivo } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const neuton = Neuton({
  subsets: ["latin"],
  weight: ["300", "400", "700", "800"],
  variable: "--font-neuton",
  display: "swap",
});

const chivo = Chivo({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-chivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sanjay Verma Architectural Services - Heritage Conservation & Design",
  description:
    "Creating spaces that blend functionality with aesthetic appeal. Specializing in Heritage Conservation, Residential Design, and Commercial Spaces in Mayur Vihar, Delhi NCR.",
  keywords: [
    "architecture",
    "heritage conservation",
    "residential design",
    "commercial spaces",
    "Delhi NCR",
    "Mayur Vihar",
    "Sanjay Verma",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${neuton.variable} ${chivo.variable} font-chivo antialiased bg-payne-50`}
      >
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
