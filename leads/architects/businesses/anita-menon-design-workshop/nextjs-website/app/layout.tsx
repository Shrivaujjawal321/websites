import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Anita Menon Design Workshop - Sustainable Architecture & Design",
  description: "Premier architectural design firm in Preet Vihar, Delhi NCR. Specializing in sustainable architecture, interior architecture, and urban planning. 23 years of excellence.",
  keywords: "architecture, sustainable design, interior architecture, urban planning, Preet Vihar, Delhi NCR",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="grain-texture">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
