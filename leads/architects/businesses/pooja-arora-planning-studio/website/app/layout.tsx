import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pooja Arora Planning Studio - Architectural Excellence",
  description: "Premier architectural firm specializing in Heritage Conservation, Hospitality Design, and Healthcare Architecture in Chanakyapuri, Delhi NCR. 25 years of experience.",
  keywords: "architecture, planning studio, heritage conservation, hospitality design, healthcare architecture, Chanakyapuri, Delhi NCR",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
