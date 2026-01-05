import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shweta Jain Architect & Associates - Premium Architecture in Rajouri Garden",
  description: "Award-winning architecture firm in Rajouri Garden, Delhi NCR. Specializing in residential, commercial, and heritage conservation with 25+ years experience.",
  keywords: ["architecture", "Shweta Jain", "Rajouri Garden", "Delhi NCR", "residential design", "commercial architecture"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-body">
        {children}
      </body>
    </html>
  );
}
