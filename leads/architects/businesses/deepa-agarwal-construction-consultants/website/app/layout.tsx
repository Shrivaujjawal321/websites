import type { Metadata } from "next";
import { Alegreya, Quattrocento_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const alegreya = Alegreya({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-alegreya",
  display: "swap",
});

const quattrocentoSans = Quattrocento_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-quattrocento",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Deepa Agarwal Construction Consultants | Heritage Conservation in Model Town | Architecture Firm",
  description: "Deepa Agarwal Construction Consultants is a 12-year-old architecture firm in Model Town specializing in Heritage Conservation and Educational Spaces. 62+ projects completed. Contact for free consultation.",
  keywords: "Model Town architects, heritage conservation, educational spaces, interior architecture, architecture firm delhi, deepa agarwal construction consultants",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${alegreya.variable} ${quattrocentoSans.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
