import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Karan Reddy Design Consultancy - Premium Architecture",
  description: "Transforming Spaces with Neo-Classical Design. Healthcare Architecture, Urban Planning, Landscape Architecture, Interior Architecture in Punjabi Bagh. 16 years of architectural excellence.",
  keywords: "architecture, design consultancy, healthcare architecture, urban planning, landscape architecture, interior architecture, Punjabi Bagh, Delhi NCR",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
