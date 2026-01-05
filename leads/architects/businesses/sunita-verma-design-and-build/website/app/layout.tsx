import type { Metadata } from "next";
import { Arvo, Lato } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const arvo = Arvo({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-arvo",
});

const lato = Lato({
  weight: ["300", "400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-lato",
});

export const metadata: Metadata = {
  title: "Sunita Verma Design & Build - Premium Architecture in Vasant Kunj",
  description:
    "Human-centric design focused on user experience. Specializing in Educational Spaces, Landscape Architecture, Hospitality Design, and Urban Planning. 13 years of excellence.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${arvo.variable} ${lato.variable} font-lato antialiased`}>
        <Navbar />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
