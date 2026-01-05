import type { Metadata } from "next";
import { Aleo, Signika } from "next/font/google";
import "./globals.css";

const aleo = Aleo({
  subsets: ["latin"],
  variable: '--font-aleo',
  display: 'swap',
});

const signika = Signika({
  subsets: ["latin"],
  variable: '--font-signika',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Sanjay Rao Design Associates - Premium Architecture",
  description: "Sanjay Rao Design Associates - Landscape Architecture, Interior Architecture, Educational Spaces in Karol Bagh. 15 years of architectural excellence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${aleo.variable} ${signika.variable} font-body antialiased`}>
        {children}
      </body>
    </html>
  );
}
