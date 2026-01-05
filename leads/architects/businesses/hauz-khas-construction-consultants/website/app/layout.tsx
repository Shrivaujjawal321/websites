import type { Metadata } from "next";
import { Libre_Caslon_Text, PT_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const libreCaslon = Libre_Caslon_Text({
  weight: ['400', '700'],
  subsets: ["latin"],
  variable: "--font-libre-caslon",
});

const ptSans = PT_Sans({
  weight: ['400', '700'],
  subsets: ["latin"],
  variable: "--font-pt-sans",
});

export const metadata: Metadata = {
  title: "Hauz Khas Construction Consultants | Urban Planning in Rohini | Architecture Firm",
  description: "Hauz Khas Construction Consultants is a 16-year-old architecture firm in Rohini specializing in Urban Planning and Hospitality Design. 53+ projects completed. Contact for free consultation.",
  keywords: "Rohini architects, urban planning, hospitality design, educational spaces, interior architecture, architecture firm delhi, hauz khas construction consultants",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${libreCaslon.variable} ${ptSans.variable} font-body antialiased`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
