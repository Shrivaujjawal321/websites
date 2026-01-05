import type { Metadata } from "next";
import { Zilla_Slab, Overpass } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const zillaSlabFont = Zilla_Slab({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-heading",
});

const overpassFont = Overpass({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Saket Space Designers - Premium Architecture",
  description: "Timeless architecture rooted in contextual sensitivity. Landscape Architecture, Sustainable Architecture, Commercial Spaces, Educational Spaces in Saket, Delhi NCR.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${zillaSlabFont.variable} ${overpassFont.variable}`}>
      <body className="bg-background text-foreground antialiased">
        <Navbar />
        <main className="min-h-screen pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
