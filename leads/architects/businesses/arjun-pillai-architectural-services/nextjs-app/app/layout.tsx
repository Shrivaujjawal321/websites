import type { Metadata } from "next";
import { Outfit, Crimson_Pro } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const crimsonPro = Crimson_Pro({
  subsets: ["latin"],
  variable: "--font-crimson",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arjun Pillai Architectural Services | Premium Architecture in Delhi",
  description: "Human-centric design focused on user experience. Specializing in Healthcare Architecture, Urban Planning, Educational Spaces, and Sustainable Architecture in Janakpuri, Delhi. 9 years of architectural excellence with 92+ completed projects.",
  keywords: "architecture, architectural services, Delhi architecture, Janakpuri architect, healthcare architecture, urban planning, sustainable architecture, educational spaces",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${outfit.variable} ${crimsonPro.variable}`}>
      <body className={outfit.className}>{children}</body>
    </html>
  );
}
