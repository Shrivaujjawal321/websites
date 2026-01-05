import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Greater Kailash Architect & Associates | Architectural Excellence in Delhi NCR",
  description:
    "Greater Kailash Architect & Associates - 11 years of architectural excellence in Hauz Khas, Delhi. Specializing in Hospitality Design, Landscape Architecture, and Interior Architecture. 106+ projects completed.",
  keywords: [
    "architect",
    "architecture",
    "Delhi",
    "Hauz Khas",
    "Greater Kailash",
    "hospitality design",
    "landscape architecture",
    "interior architecture",
    "architectural services",
  ],
  authors: [{ name: "Greater Kailash Architect & Associates" }],
  openGraph: {
    title: "Greater Kailash Architect & Associates",
    description: "11 years of architectural excellence in Delhi NCR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
