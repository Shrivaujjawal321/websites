import type { Metadata } from "next";
import { Playfair_Display, Work_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "700", "900"],
});

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-worksans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Defence Colony Space Designers | Urban Planning in South Extension | Architecture Firm",
  description:
    "Defence Colony Space Designers is a 20-year-old architecture firm in South Extension specializing in Urban Planning and Interior Architecture. 148+ projects completed. Contact for free consultation.",
  keywords: [
    "South Extension architects",
    "urban planning",
    "interior architecture",
    "hospitality design",
    "architecture firm delhi",
    "defence colony space designers",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${workSans.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
