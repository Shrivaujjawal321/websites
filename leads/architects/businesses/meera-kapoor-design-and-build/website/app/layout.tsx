import type { Metadata } from "next";
import { Rozha_One, Didact_Gothic } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const rozhaOne = Rozha_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-rozha-one",
  display: "swap",
});

const didactGothic = Didact_Gothic({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-didact-gothic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Meera Kapoor Design & Build | Hospitality Design in Janakpuri | Architecture Firm",
  description: "Meera Kapoor Design & Build is a 15-year-old architecture firm in Janakpuri specializing in Hospitality Design and Educational Spaces. 144+ projects completed. Contact for free consultation.",
  keywords: "Janakpuri architects, hospitality design, educational spaces, architecture firm delhi, meera kapoor design & build",
  authors: [{ name: "Meera Kapoor Design & Build" }],
  openGraph: {
    title: "Meera Kapoor Design & Build | Architecture Firm in Janakpuri",
    description: "15 years of architectural excellence. 144+ projects completed.",
    type: "website",
    url: "https://meerakapoordesignbuild.com/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meera Kapoor Design & Build | Architecture Firm",
    description: "Hospitality Design and Educational Spaces in Janakpuri",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${rozhaOne.variable} ${didactGothic.variable}`}>
      <body className="font-body antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
