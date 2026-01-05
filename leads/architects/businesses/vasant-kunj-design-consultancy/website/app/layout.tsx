import type { Metadata } from "next";
import { Source_Serif_4, Nunito_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const sourceSerifPro = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif-pro",
  display: "swap",
  weight: ["400", "600", "700", "900"],
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito-sans",
  display: "swap",
  weight: ["300", "400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Vasant Kunj Design Consultancy - Premium Architecture & Design",
  description:
    "Timeless architecture rooted in contextual sensitivity. 9 years of excellence in Educational Spaces, Residential Design, Urban Planning, and Landscape Architecture in Dwarka, Delhi NCR.",
  keywords:
    "architecture, design consultancy, Dwarka, Delhi NCR, residential design, urban planning, landscape architecture, educational spaces",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sourceSerifPro.variable} ${nunitoSans.variable}`}>
      <body className="font-sans antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
