import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vaastu Design Studio - Architectural Excellence in Dwarka",
  description: "Vaastu Design Studio - 21 years of architectural excellence specializing in Residential Design and Hospitality Design in Dwarka, Delhi NCR.",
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
