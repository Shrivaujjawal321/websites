import type { Metadata } from "next";
import { Bitter, Karla } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const bitter = Bitter({
  subsets: ["latin"],
  variable: "--font-bitter",
  display: "swap",
});

const karla = Karla({
  subsets: ["latin"],
  variable: "--font-karla",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Deepa Menon Space Designers | Landscape Architecture in Noida Sector 18",
  description:
    "Deepa Menon Space Designers is a 9-year-old architecture firm in Noida Sector 18 specializing in Landscape Architecture and Commercial Spaces. 113+ projects completed. Contact for free consultation.",
  keywords:
    "Noida Sector 18 architects, landscape architecture, commercial spaces, hospitality design, architecture firm delhi, deepa menon space designers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bitter.variable} ${karla.variable}`}>
      <body className="font-karla bg-cream text-moss-800 antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
