import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { BackgroundPaths } from "@/components/ui/background-paths";

const cormorant = Cormorant_Garamond({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arun Chopra Architects - Sustainable Architecture in Delhi NCR",
  description: "Leading architectural firm specializing in heritage conservation, commercial spaces, educational facilities, and healthcare architecture. 12+ years of excellence in Civil Lines, Delhi NCR.",
  keywords: "architecture, Delhi architects, heritage conservation, commercial architecture, sustainable design",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased bg-slate-950 text-slate-50">
        <BackgroundPaths />
        <Navigation />
        <main className="relative z-10 pt-[73px]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
