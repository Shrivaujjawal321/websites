import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Creative Construction Consultants | Urban Planning in Defence Colony | Architecture Firm",
  description: "Creative Construction Consultants is a 22-year-old architecture firm in Defence Colony specializing in Urban Planning and Educational Spaces. 49+ projects completed. Contact for free consultation.",
  keywords: "Defence Colony architects, urban planning, educational spaces, heritage conservation, landscape architecture, architecture firm delhi, creative construction consultants",
  authors: [{ name: "Creative Construction Consultants" }],
  openGraph: {
    title: "Creative Construction Consultants | Architecture Firm in Defence Colony",
    description: "22 years of architectural excellence. 49+ projects completed.",
    type: "website",
    url: "https://creativeconstructionconsultants.com/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creative Construction Consultants | Architecture Firm",
    description: "Urban Planning and Educational Spaces in Defence Colony",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://creativeconstructionconsultants.com/" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ArchitecturalFirm",
              "name": "Creative Construction Consultants",
              "description": "Timeless architecture rooted in contextual sensitivity",
              "url": "https://creativeconstructionconsultants.com",
              "telephone": "+91-9850346433",
              "email": "contact@creativeconstru@yahoo.com",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Defence Colony",
                "addressRegion": "Delhi NCR",
                "addressCountry": "IN"
              },
              "founder": {
                "@type": "Person",
                "name": "Ar. Sharma"
              },
              "foundingDate": "2002",
              "numberOfEmployees": "15",
              "areaServed": "Delhi NCR",
              "serviceType": ["Urban Planning", "Educational Spaces", "Heritage Conservation", "Landscape Architecture"]
            })
          }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
