import type { Metadata } from "next";
import { Rokkitt, Oxygen } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const rokkitt = Rokkitt({
  subsets: ["latin"],
  variable: "--font-rokkitt",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const oxygen = Oxygen({
  subsets: ["latin"],
  variable: "--font-oxygen",
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "Manish Reddy Planning Consultants - Premium Architecture in Greater Kailash",
  description: "25 years of architectural excellence in Greater Kailash. Specializing in Hospitality Design, Healthcare Architecture, and Educational Spaces. IIID member with 130+ completed projects.",
  keywords: "manish reddy planning consultants, Greater Kailash architects, architecture firm delhi, hospitality design, healthcare architecture, educational spaces",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${rokkitt.variable} ${oxygen.variable} antialiased`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
