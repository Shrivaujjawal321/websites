import type { Metadata } from "next";
import { Archivo, Open_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Defence Colony Design Workshop | Hospitality Design in Shahdara | Architecture Firm",
  description: "Defence Colony Design Workshop is a 12-year-old architecture firm in Shahdara specializing in Hospitality Design and Educational Spaces. 128+ projects completed. Contact for free consultation.",
  keywords: ["Shahdara architects", "hospitality design", "educational spaces", "residential design", "architecture firm delhi", "defence colony design workshop"],
  openGraph: {
    title: "Defence Colony Design Workshop | Hospitality Design in Shahdara",
    description: "Transforming visions into iconic structures with 12 years of architectural excellence",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${archivo.variable} ${openSans.variable} antialiased font-body`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
