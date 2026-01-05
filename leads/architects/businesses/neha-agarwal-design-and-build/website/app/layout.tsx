import type { Metadata } from "next";
import { Lustria, Nunito } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const lustria = Lustria({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-lustria",
});

const nunito = Nunito({
  weight: ["300", "400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  title: "Neha Agarwal Design & Build | Interior Architecture in Model Town | Architecture Firm",
  description:
    "Neha Agarwal Design & Build is a 20-year-old architecture firm in Model Town specializing in Interior Architecture and Heritage Conservation. 124+ projects completed. Contact for free consultation.",
  keywords: [
    "Model Town architects",
    "interior architecture",
    "heritage conservation",
    "hospitality design",
    "commercial spaces",
    "architecture firm delhi",
    "neha agarwal design & build",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lustria.variable} ${nunito.variable}`}>
      <body className="font-body">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
