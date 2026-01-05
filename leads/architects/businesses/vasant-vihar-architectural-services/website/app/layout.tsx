import type { Metadata } from "next";
import { Cardo, Fira_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const cardo = Cardo({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-cardo" });
const fira = Fira_Sans({ weight: ["300", "400", "500", "600", "700"], subsets: ["latin"], variable: "--font-fira" });

export const metadata: Metadata = {
  title: "Vasant Vihar Architectural Services - Premium Architecture in Delhi",
  description: "Transform your spaces with sustainable green architecture design. 18 years of experience in commercial spaces and residential design in Janakpuri, Delhi NCR.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cardo.variable} ${fira.variable}`}>
      <body className="font-fira">
        <Navbar />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}