import type { Metadata } from "next";
import { Philosopher, Exo_2 } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const philosopher = Philosopher({
  weight: ['400', '700'],
  subsets: ["latin"],
  variable: '--font-philosopher',
});

const exo2 = Exo_2({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ["latin"],
  variable: '--font-exo',
});

export const metadata: Metadata = {
  title: "Sanjay Malhotra Urban Designers | Award-Winning Urban Planning",
  description: "Transform your urban spaces with innovative design solutions. Expert urban planning, architectural design, and sustainable development services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${philosopher.variable} ${exo2.variable} antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
