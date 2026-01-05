import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Vasant Kunj Design Workshop - Premium Architecture & Design",
  description: "Transform your spaces with industrial chic design. 18 years of expertise in healthcare architecture and hospitality design. Human-centric design focused on user experience.",
  keywords: "architecture, design, healthcare architecture, hospitality design, industrial chic, Vasant Kunj, Delhi NCR",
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
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
