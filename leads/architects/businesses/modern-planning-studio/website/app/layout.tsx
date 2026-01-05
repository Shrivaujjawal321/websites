import type { Metadata } from "next";
import { Crete_Round, Varela_Round } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const creteRound = Crete_Round({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const varelaRound = Varela_Round({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Modern Planning Studio - Premium Architecture in Delhi NCR",
  description: "Modern Planning Studio offers Healthcare Architecture, Interior Architecture, Urban Planning, and Commercial Spaces in Malviya Nagar, Delhi NCR. 19 years of architectural excellence.",
  keywords: "architecture, planning, interior design, urban planning, healthcare architecture, commercial spaces, Delhi NCR, Malviya Nagar",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${creteRound.variable} ${varelaRound.variable}`}>
      <body className="font-body antialiased bg-white text-gray-900">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
