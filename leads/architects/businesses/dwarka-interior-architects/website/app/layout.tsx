import type { Metadata } from "next";
import { Libre_Baskerville, Rubik } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const libreBaskerville = Libre_Baskerville({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-libre-baskerville",
});

const rubik = Rubik({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-rubik",
});

export const metadata: Metadata = {
  title: "Dwarka Interior Architects | Interior Architecture in Mayur Vihar",
  description:
    "Dwarka Interior Architects is a 9-year-old architecture firm in Mayur Vihar specializing in Interior Architecture and Sustainable Architecture. 45+ projects completed. Contact for free consultation.",
  keywords: [
    "Mayur Vihar architects",
    "interior architecture",
    "sustainable architecture",
    "urban planning",
    "architecture firm delhi",
    "dwarka interior architects",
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
        className={`${libreBaskerville.variable} ${rubik.variable} font-rubik antialiased`}
      >
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
