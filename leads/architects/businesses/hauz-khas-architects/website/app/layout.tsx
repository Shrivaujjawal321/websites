import type { Metadata } from "next";
import { Cardo, Karla } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const cardo = Cardo({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-cardo",
});

const karla = Karla({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-karla",
});

export const metadata: Metadata = {
  title: "Hauz Khas Architects | Heritage Conservation in Defence Colony | Architecture Firm",
  description: "Hauz Khas Architects is a 16-year-old architecture firm in Defence Colony specializing in Heritage Conservation and Educational Spaces. 149+ projects completed. Contact for free consultation.",
  keywords: "Defence Colony architects, heritage conservation, educational spaces, healthcare architecture, hospitality design, architecture firm delhi, hauz khas architects",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cardo.variable} ${karla.variable} font-karla antialiased`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
