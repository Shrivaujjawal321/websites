import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Premium Architect Studio | Architectural Excellence",
  description: "Where visionary design meets timeless craftsmanship. Creating spaces that inspire.",
  keywords: ["architecture", "design", "luxury", "premium", "building", "interior design"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-raisin-black">
        {children}
      </body>
    </html>
  );
}
