import type { Metadata } from "next";
import { Vollkorn, Fira_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const vollkorn = Vollkorn({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "600", "700", "900"],
});

const firaSans = Fira_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Premium Design & Build | Interior Architecture in Chanakyapuri",
  description:
    "Premium Design & Build is a 18-year-old architecture firm in Chanakyapuri specializing in Interior Architecture and Healthcare Architecture. 25+ projects completed.",
  keywords:
    "Chanakyapuri architects, interior architecture, healthcare architecture, hospitality design, architecture firm delhi, premium design & build",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${vollkorn.variable} ${firaSans.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
