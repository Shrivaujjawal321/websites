import type { Metadata } from "next";
import { Rufina, Archivo } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const rufina = Rufina({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-rufina",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Silhouette Architects | Commercial Spaces in Nehru Place | Architecture Firm",
  description: "Silhouette Architects is a 22-year-old architecture firm in Nehru Place specializing in Commercial Spaces and Interior Architecture. 41+ projects completed. Contact for free consultation.",
  keywords: "Nehru Place architects, commercial spaces, interior architecture, architecture firm delhi, silhouette architects",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${rufina.variable} ${archivo.variable}`}>
      <body className="font-body antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
