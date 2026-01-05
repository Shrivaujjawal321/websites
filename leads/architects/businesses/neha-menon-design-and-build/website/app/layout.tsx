import type { Metadata } from "next";
import { Cormorant, Karla } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const cormorant = Cormorant({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const karla = Karla({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Neha Menon Design & Build | Interior Architecture in Pitampura | Architecture Firm",
  description: "Neha Menon Design & Build is a 9-year-old architecture firm in Pitampura specializing in Interior Architecture and Sustainable Architecture. 38+ projects completed. Contact for free consultation.",
  keywords: "Pitampura architects, interior architecture, sustainable architecture, heritage conservation, architecture firm delhi, neha menon design & build",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${karla.variable}`}>
      <body className="bg-dark-950 text-white antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
