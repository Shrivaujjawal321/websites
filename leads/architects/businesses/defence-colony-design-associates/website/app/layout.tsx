import type { Metadata } from "next";
import { Josefin_Sans, Lato } from "next/font/google";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import "./globals.css";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  variable: "--font-josefin",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
  weight: ["300", "400", "700", "900"],
});

export const metadata: Metadata = {
  title: "Defence Colony Design Associates | Commercial Spaces in Model Town | Architecture Firm",
  description: "Defence Colony Design Associates is a 10-year-old architecture firm in Model Town specializing in Commercial Spaces and Interior Architecture. 70+ projects completed. Contact for free consultation.",
  keywords: "Model Town architects, commercial spaces, interior architecture, urban planning, architecture firm delhi, defence colony design associates",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${josefin.variable} ${lato.variable}`}>
      <body className="font-body bg-graphite-50 text-graphite antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
