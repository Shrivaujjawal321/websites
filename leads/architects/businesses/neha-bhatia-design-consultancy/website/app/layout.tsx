import type { Metadata } from "next";
import { Vidaloka, Rubik } from "next/font/google";
import "./globals.css";

const vidaloka = Vidaloka({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vidaloka",
  display: "swap",
});

const rubik = Rubik({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-rubik",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Neha Bhatia Design Consultancy - Premium Architecture & Interior Design",
  description: "Transforming Spaces with Modern Contemporary Design. Healthcare Architecture, Commercial Spaces, Interior Architecture, and Heritage Conservation in Civil Lines, Delhi NCR. 13 years of architectural excellence.",
  keywords: "architecture, interior design, healthcare architecture, commercial spaces, heritage conservation, Civil Lines, Delhi NCR, Neha Bhatia",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${vidaloka.variable} ${rubik.variable}`}>
      <body className={rubik.className}>{children}</body>
    </html>
  );
}
