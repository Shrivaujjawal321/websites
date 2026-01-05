import type { Metadata } from "next";
import { Yeseva_One, Josefin_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const yesevaOne = Yeseva_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const josefinSans = Josefin_Sans({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Priya Kapoor Architect & Associates | Commercial Spaces in Saket | Architecture Firm",
  description: "Priya Kapoor Architect & Associates is a 19-year-old architecture firm in Saket specializing in Commercial Spaces and Residential Design. 31+ projects completed. Contact for free consultation.",
  keywords: "Saket architects, commercial spaces, residential design, architecture firm delhi, priya kapoor architect & associates",
  authors: [{ name: "Priya Kapoor Architect & Associates" }],
  openGraph: {
    title: "Priya Kapoor Architect & Associates",
    description: "19 years of architectural excellence in Saket. Specializing in Commercial Spaces and Residential Design.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${yesevaOne.variable} ${josefinSans.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
