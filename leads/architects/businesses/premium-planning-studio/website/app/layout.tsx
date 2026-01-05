import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Premium Planning Studio - Sustainable Architecture in Vasant Kunj",
  description: "Premium Planning Studio offers sustainable architecture design in Vasant Kunj with 17+ years of experience. Specializing in interior architecture, commercial spaces, hospitality design, and urban planning.",
  keywords: ["architecture", "Vasant Kunj", "sustainable design", "interior architecture", "commercial spaces", "urban planning"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
