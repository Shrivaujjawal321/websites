import type { Metadata } from "next";
import { Montserrat, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Green Park Architect & Associates | Heritage Conservation in Pitampura | Architecture Firm",
  description: "Green Park Architect & Associates is a 17-year-old architecture firm in Pitampura specializing in Heritage Conservation and Residential Design. 148+ projects completed. Contact for free consultation.",
  keywords: "Pitampura architects, heritage conservation, residential design, healthcare architecture, educational spaces, architecture firm delhi, green park architect & associates",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${montserrat.variable} ${sourceSans.variable}`}>
      <body>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
