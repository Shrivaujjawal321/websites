import type { Metadata } from "next";
import { Sorts_Mill_Goudy, Assistant } from "next/font/google";
import "./globals.css";

const sortsMill = Sorts_Mill_Goudy({
  weight: ['400'],
  subsets: ["latin"],
  variable: '--font-sorts-mill-goudy',
  display: 'swap',
});

const assistant = Assistant({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ["latin"],
  variable: '--font-assistant',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Creative Design & Build | Hospitality Design in Defence Colony | Architecture Firm",
  description: "Creative Design & Build is a 17-year-old architecture firm in Defence Colony specializing in Hospitality Design and Urban Planning. 30+ projects completed. Contact for free consultation.",
  keywords: "Defence Colony architects, hospitality design, urban planning, landscape architecture, architecture firm delhi, creative design & build",
  openGraph: {
    title: "Creative Design & Build | Architecture Firm in Defence Colony",
    description: "17 years of architectural excellence. 30+ projects completed.",
    type: "website",
    url: "https://creativedesignbuild.com/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creative Design & Build | Architecture Firm",
    description: "Hospitality Design and Urban Planning in Defence Colony",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sortsMill.variable} ${assistant.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ArchitecturalFirm",
              "name": "Creative Design & Build",
              "description": "Human-centric design focused on user experience",
              "url": "https://creativedesignbuild.com",
              "telephone": "+91-8788756958",
              "email": "contact@creativedesigna@yahoo.com",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Defence Colony",
                "addressRegion": "Delhi NCR",
                "addressCountry": "IN"
              },
              "founder": {
                "@type": "Person",
                "name": "Ar. Gupta"
              },
              "foundingDate": "2007",
              "numberOfEmployees": "4",
              "areaServed": "Delhi NCR",
              "serviceType": ["Hospitality Design","Urban Planning","Landscape Architecture"]
            })
          }}
        />
      </head>
      <body className={`${assistant.className} antialiased bg-cream-50 text-sage-900`}>
        {children}
      </body>
    </html>
  );
}
