import type { Metadata } from "next";
import { Playfair_Display, Cabin } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
});

const cabin = Cabin({
  subsets: ["latin"],
  variable: '--font-cabin',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Vikram Jain Architecture Studio - Premium Architecture in Mayur Vihar",
  description: "Vikram Jain Architecture Studio - Residential Design, Healthcare Architecture, Interior Architecture in Mayur Vihar. 23 years of architectural excellence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${cabin.variable}`}>
      <body className="font-body antialiased bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
