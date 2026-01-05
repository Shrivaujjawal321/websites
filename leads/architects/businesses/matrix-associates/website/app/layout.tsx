import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Matrix Associates - Premium Architecture & Interior Design",
  description: "Matrix Associates - Creating spaces that blend functionality with aesthetic appeal. 23 years of architectural excellence in Greater Kailash, Delhi NCR.",
  keywords: "architecture, interior design, hospitality design, residential design, Greater Kailash, Delhi NCR",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
