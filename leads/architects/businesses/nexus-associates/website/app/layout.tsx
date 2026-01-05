import type { Metadata } from "next";
import { Cormorant_Garamond, Nunito } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ["latin"],
  variable: '--font-heading',
});

const nunito = Nunito({
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ["latin"],
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: "Nexus Associates | Architectural Excellence in Vasant Kunj",
  description: "Nexus Associates - Hospitality Design, Heritage Conservation, Landscape Architecture in Vasant Kunj. 16 years of architectural excellence with 74+ completed projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cormorantGaramond.variable} ${nunito.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
