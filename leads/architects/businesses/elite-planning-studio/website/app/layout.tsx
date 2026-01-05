import type { Metadata } from "next";
import { Crimson_Pro, Assistant } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const crimsonPro = Crimson_Pro({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-crimson-pro",
  display: "swap",
});

const assistant = Assistant({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-assistant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Elite Planning Studio | Commercial Spaces in Connaught Place | Architecture Firm",
  description: "Elite Planning Studio is a 21-year-old architecture firm in Connaught Place specializing in Commercial Spaces and Sustainable Architecture. 68+ projects completed. Contact for free consultation.",
  keywords: "Connaught Place architects, commercial spaces, sustainable architecture, hospitality design, architecture firm delhi, elite planning studio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${crimsonPro.variable} ${assistant.variable}`}>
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
