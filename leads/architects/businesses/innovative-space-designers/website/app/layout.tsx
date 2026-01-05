import type { Metadata } from "next";
import { Sorts_Mill_Goudy } from "next/font/google";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import "./globals.css";

const sortsMill = Sorts_Mill_Goudy({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Innovative Space Designers | Architectural Excellence in Delhi",
  description: "Innovative Space Designers - Landscape Architecture, Healthcare Architecture, Urban Planning in Connaught Place. 9 years of architectural excellence.",
  keywords: ["architecture", "landscape architecture", "healthcare architecture", "urban planning", "Delhi", "Connaught Place"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Gudea:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${sortsMill.variable} font-body antialiased`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
