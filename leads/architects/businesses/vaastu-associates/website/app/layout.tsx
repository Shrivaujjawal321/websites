import type { Metadata } from "next";
import { Libre_Baskerville, Rubik } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const libreBaskerville = Libre_Baskerville({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-heading",
});

const rubik = Rubik({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Vaastu Associates | Architectural Excellence in Pitampura",
  description:
    "Vaastu Associates - Hospitality Design, Interior Architecture, Healthcare Architecture in Pitampura. 12 years of architectural excellence.",
  keywords: [
    "architecture",
    "Pitampura architects",
    "hospitality design",
    "interior architecture",
    "healthcare architecture",
    "Delhi architects",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${libreBaskerville.variable} ${rubik.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
