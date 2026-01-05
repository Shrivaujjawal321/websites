import type { Metadata } from "next";
import { Merriweather, Fira_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const merriweather = Merriweather({
  weight: ["300", "400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-heading",
});

const firaSans = Fira_Sans({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Elite Interior Architects | Residential Design in Punjabi Bagh | Architecture Firm",
  description: "Elite Interior Architects is a 19-year-old architecture firm in Punjabi Bagh specializing in Residential Design and Educational Spaces. 44+ projects completed. Contact for free consultation.",
  keywords: ["Punjabi Bagh architects", "residential design", "educational spaces", "healthcare architecture", "heritage conservation", "architecture firm delhi", "elite interior architects"],
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${merriweather.variable} ${firaSans.variable} antialiased font-body`}
      >
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
