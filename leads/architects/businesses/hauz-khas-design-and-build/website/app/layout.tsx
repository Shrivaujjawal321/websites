import type { Metadata } from "next";
import { Lora, Noto_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const notoSans = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hauz Khas Design & Build | Urban Planning in Noida Sector 18 | Architecture Firm",
  description: "Hauz Khas Design & Build is a 15-year-old architecture firm in Noida Sector 18 specializing in Urban Planning and Sustainable Architecture. 115+ projects completed. Contact for free consultation.",
  keywords: ["Noida Sector 18 architects", "urban planning", "sustainable architecture", "residential design", "heritage conservation", "architecture firm delhi", "hauz khas design & build"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${lora.variable} ${notoSans.variable} font-body antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
