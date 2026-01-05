import type { Metadata } from "next";
import { Aleo, Mukta } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const aleo = Aleo({
  subsets: ["latin"],
  variable: "--font-aleo",
  display: "swap",
});

const mukta = Mukta({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-mukta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Karan Verma Building Designers | Healthcare Architecture in Shahdara | Architecture Firm",
  description: "Karan Verma Building Designers is a 9-year-old architecture firm in Shahdara specializing in Healthcare Architecture and Urban Planning. 87+ projects completed. Contact for free consultation.",
  keywords: "Shahdara architects, healthcare architecture, urban planning, architecture firm delhi, karan verma building designers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${aleo.variable} ${mukta.variable}`}>
      <body className="font-mukta antialiased bg-white text-dark">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
