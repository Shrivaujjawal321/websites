import type { Metadata } from "next";
import { Prata, Mulish } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const prata = Prata({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-prata",
});

const mulish = Mulish({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-mulish",
});

export const metadata: Metadata = {
  title: "Vikram Iyer Design & Build - Premium Architecture",
  description:
    "Timeless architecture rooted in contextual sensitivity. Heritage Conservation, Landscape Architecture, Educational Spaces in Civil Lines. 21 years of architectural excellence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${prata.variable} ${mulish.variable}`}>
      <body className="font-mulish antialiased bg-background text-foreground">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
