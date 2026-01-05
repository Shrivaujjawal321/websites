import type { Metadata } from "next";
import { Yeseva_One, Hind_Madurai } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const yeseva = Yeseva_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const hindMadurai = Hind_Madurai({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Innovative Building Designers | Sustainable Architecture in Paschim Vihar",
  description: "Innovative Building Designers is a 15-year-old architecture firm in Paschim Vihar specializing in Sustainable Architecture and Healthcare Architecture. 147+ projects completed. Contact for free consultation.",
  keywords: ["Paschim Vihar architects", "sustainable architecture", "healthcare architecture", "heritage conservation", "residential design", "architecture firm delhi", "innovative building designers"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${yeseva.variable} ${hindMadurai.variable}`}>
      <body className="font-body antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
