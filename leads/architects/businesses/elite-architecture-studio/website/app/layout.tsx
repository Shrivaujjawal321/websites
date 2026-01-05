import type { Metadata } from "next";
import { Fraunces, Public_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Elite Architecture Studio | Commercial Spaces in Nehru Place | Architecture Firm",
  description: "Elite Architecture Studio is a 21-year-old architecture firm in Nehru Place specializing in Commercial Spaces and Landscape Architecture. 40+ projects completed. Contact for free consultation.",
  keywords: "Nehru Place architects, commercial spaces, landscape architecture, hospitality design, heritage conservation, architecture firm delhi, elite architecture studio",
  openGraph: {
    title: "Elite Architecture Studio | Commercial Spaces in Nehru Place",
    description: "21 years of architectural excellence in Nehru Place. Creating spaces that inspire, function flawlessly, and stand the test of time.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${publicSans.variable}`}>
      <body className="font-sans antialiased bg-white dark:bg-dark-950 text-dark-950 dark:text-white">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
