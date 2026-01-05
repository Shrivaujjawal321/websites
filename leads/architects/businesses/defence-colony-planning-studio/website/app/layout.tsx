import type { Metadata } from "next";
import { DM_Sans, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const ibmPlex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  variable: "--font-ibm-plex",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Defence Colony Planning Studio | Interior Architecture in Punjabi Bagh | Architecture Firm",
  description: "Defence Colony Planning Studio is a 15-year-old architecture firm in Punjabi Bagh specializing in Interior Architecture and Landscape Architecture. 67+ projects completed. Contact for free consultation.",
  keywords: ["Punjabi Bagh architects", "interior architecture", "landscape architecture", "heritage conservation", "architecture firm delhi", "defence colony planning studio"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${ibmPlex.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
