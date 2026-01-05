import type { Metadata } from "next";
import { Marcellus, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marcellus",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-hind",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Meera Arora Design & Build | Educational Spaces in Defence Colony | Architecture Firm",
  description: "Meera Arora Design & Build is a 25-year-old architecture firm in Defence Colony specializing in Educational Spaces and Interior Architecture. 41+ projects completed. Contact for free consultation.",
  keywords: "Defence Colony architects, educational spaces, interior architecture, residential design, hospitality design, architecture firm delhi, meera arora design & build",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${marcellus.variable} ${hindSiliguri.variable}`}>
      <body className="font-body bg-wisteria-dark text-wisteria-light antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
