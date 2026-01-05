import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Rohit Patel Design Consultancy - Premium Architecture",
  description: "Innovative architectural solutions for modern living challenges. Specializing in Educational Spaces, Landscape Architecture, and Heritage Conservation in Delhi NCR.",
  keywords: ["architecture", "design consultancy", "Delhi NCR", "Karol Bagh", "educational spaces", "landscape architecture", "heritage conservation"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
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
