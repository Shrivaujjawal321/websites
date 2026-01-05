import type { Metadata } from "next";
import { Yeseva_One, Josefin_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const yeseva = Yeseva_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-yeseva",
});

const josefin = Josefin_Sans({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-josefin",
});

export const metadata: Metadata = {
  title: "Deepa Jain Architecture Studio | Heritage Conservation in Punjabi Bagh",
  description: "Deepa Jain Architecture Studio is a 10-year-old architecture firm in Punjabi Bagh specializing in Heritage Conservation and Hospitality Design. 132+ projects completed.",
  keywords: ["Punjabi Bagh architects", "heritage conservation", "hospitality design", "healthcare architecture", "architecture firm delhi"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${yeseva.variable} ${josefin.variable} font-body antialiased bg-earth-50`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
