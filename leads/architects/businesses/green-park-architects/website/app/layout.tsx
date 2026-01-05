import type { Metadata } from "next";
import { Raleway, Nunito } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Green Park Architects - Premium Neo-Classical Architecture",
  description: "Green Park Architects - 25+ years of excellence in healthcare architecture, urban planning, hospitality design, and residential projects. Based in Janakpuri, Delhi NCR.",
  keywords: ["architecture", "architects", "Janakpuri", "Delhi NCR", "neo-classical", "healthcare architecture", "urban planning", "hospitality design", "residential design"],
  authors: [{ name: "Green Park Architects" }],
  openGraph: {
    title: "Green Park Architects - Premium Neo-Classical Architecture",
    description: "25+ years of architectural excellence in Delhi NCR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${raleway.variable} ${nunito.variable}`}>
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
