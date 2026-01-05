import type { Metadata } from "next";
import { Spectral, Work_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const spectral = Spectral({
  weight: ["400", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-spectral",
  display: "swap",
});

const workSans = Work_Sans({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-work-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vasant Kunj Urban Designers - Premium Architecture",
  description: "Innovative solutions for modern living challenges. 24 years of architectural excellence in sustainable and healthcare architecture.",
  keywords: "architecture, urban design, sustainable architecture, healthcare architecture, Delhi NCR, Mayur Vihar",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spectral.variable} ${workSans.variable}`}>
      <body className="font-body antialiased">
        <Navbar />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
