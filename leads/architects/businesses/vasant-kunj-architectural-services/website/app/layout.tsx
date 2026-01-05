import type { Metadata } from "next";
import { Spectral, Assistant } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const spectral = Spectral({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-spectral",
  display: "swap",
});

const assistant = Assistant({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-assistant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vasant Kunj Architectural Services | Sustainable Green Architecture",
  description:
    "Premium architectural services specializing in sustainable green architecture and healthcare architecture. 19 years of excellence in innovative design solutions.",
  keywords: [
    "architecture",
    "sustainable architecture",
    "healthcare architecture",
    "green building",
    "architectural services",
    "Janakpuri",
    "Delhi",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spectral.variable} ${assistant.variable}`}>
      <body className="antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
