import type { Metadata } from "next";
import { Playfair_Display_SC, Cantarell } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";

const playfair = Playfair_Display_SC({
  weight: ["400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-heading",
});

const cantarell = Cantarell({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Modern Architecture Studio | Urban Planning in Karol Bagh | Architecture Firm",
  description:
    "Modern Architecture Studio is a 16-year-old architecture firm in Karol Bagh specializing in Urban Planning and Sustainable Architecture. 56+ projects completed. Contact for free consultation.",
  keywords:
    "Karol Bagh architects, urban planning, sustainable architecture, residential design, interior architecture, architecture firm delhi, modern architecture studio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${cantarell.variable} font-body antialiased bg-dark text-white`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Navbar />
          <main className="min-h-screen pt-20">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
