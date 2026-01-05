import type { Metadata } from "next";
import { Literata, Work_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const literata = Literata({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Green Park Urban Designers | Urban Planning in Mayur Vihar | Architecture Firm",
  description: "Green Park Urban Designers is a 13-year-old architecture firm in Mayur Vihar specializing in Urban Planning and Educational Spaces. 114+ projects completed. Contact for free consultation.",
  keywords: ["Mayur Vihar architects", "urban planning", "educational spaces", "interior architecture", "hospitality design", "architecture firm delhi", "green park urban designers"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${literata.variable} ${workSans.variable}`}>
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
