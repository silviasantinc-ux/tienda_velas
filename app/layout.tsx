import type { Metadata } from "next";
import "./globals.css";

const BASE = 'https://www.llumandglow.com'

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: 'llum & glow — velas artesanales en el área de Barcelona',
    template: '%s | llum & glow',
  },
  description: 'Velas artesanales elaboradas a mano en el área de Barcelona con cera de soja natural, mechas de algodón y fragancias únicas. Descubre la colección llum & glow.',
  keywords: ['velas artesanales', 'velas artesanales barcelona', 'velas de soja', 'velas perfumadas', 'regalo', 'llum and glow', 'velas barcelona'],
  authors: [{ name: 'llum & glow' }],
  creator: 'llum & glow',
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: BASE,
    siteName: 'llum & glow',
    title: 'llum & glow — velas artesanales en el área de Barcelona',
    description: 'Velas elaboradas a mano en el área de Barcelona con cera de soja natural y fragancias únicas para transformar tu hogar.',
    images: [{ url: `${BASE}/todas_las_velas.jpg`, width: 1200, height: 630, alt: 'llum & glow velas artesanales' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'llum & glow — velas artesanales',
    description: 'Velas elaboradas a mano con cera de soja natural y fragancias únicas.',
    images: [`https://www.llumandglow.com/todas_las_velas.jpg`],
  },
  alternates: {
    canonical: BASE,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  verification: {
    google: 'vSQCArpGm06TK9XuPhL6Bl6DKddWJ6H7VHYirbpUHhs',
  },
}

const jsonLdOrganizacion = {
  '@context': 'https://schema.org',
  '@type': 'Store',
  name: 'llum & glow',
  url: BASE,
  description: 'Velas artesanales elaboradas a mano en el área de Barcelona con cera de soja natural, mechas de algodón y fragancias únicas.',
  email: 'info@llumandglow.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Barcelona',
    addressRegion: 'Cataluña',
    addressCountry: 'ES',
  },
  areaServed: { '@type': 'Country', name: 'España' },
  sameAs: [],
}

const jsonLdWebSite = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'llum & glow',
  url: BASE,
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: `${BASE}/tienda?q={search_term_string}` },
    'query-input': 'required name=search_term_string',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500;600;700&family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Dancing+Script:wght@700&family=Bagel+Fat+One&family=Figtree:wght@400;600&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col bg-[#f6f4f1] text-[#1b1b1b]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganizacion) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }} />
        {children}
      </body>
    </html>
  );
}
