import type { Metadata } from "next";
import { Prata, Nunito_Sans } from "next/font/google";
import "./globals.css";

const prata = Prata({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-prata',
  display: 'swap',
});

const nunitoSans = Nunito_Sans({
  weight: ['300', '400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Creative Building Designers - Industrial Chic Architecture",
  description: "Sustainable design that respects environment and culture. Specializing in Healthcare and Landscape Architecture with 8 years of experience in Noida.",
  keywords: "architecture, building designers, healthcare architecture, landscape architecture, industrial chic, sustainable design, Noida architects",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${prata.variable} ${nunitoSans.variable}`}>
      <body className="font-body antialiased bg-sand-50 text-sand-900">
        {children}
      </body>
    </html>
  );
}
