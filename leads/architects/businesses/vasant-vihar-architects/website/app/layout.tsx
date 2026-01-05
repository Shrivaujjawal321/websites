import type { Metadata } from "next";
import { Libre_Baskerville, Rubik } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const libreBaskerville = Libre_Baskerville({
  weight: ['400', '700'],
  subsets: ["latin"],
  variable: '--font-libre-baskerville',
  display: 'swap',
});

const rubik = Rubik({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ["latin"],
  variable: '--font-rubik',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Vasant Vihar Architects - Premium Architecture in Rohini",
  description: "Transform your spaces with neo-classical design. Vasant Vihar Architects specializes in commercial spaces and healthcare architecture with 10 years of excellence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${libreBaskerville.variable} ${rubik.variable}`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
