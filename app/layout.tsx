import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const SITE_URL = "https://eletrofortes.cv";
const SITE_NAME = "Electro Fortes";
const DEFAULT_DESCRIPTION =
  "Electricistas certificados em Cabo Verde. Instalação, manutenção, reparação elétrica, painéis solares, videovigilância CCTV e iluminação para eventos em todo o arquipélago.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Electro Fortes — Electricistas Certificados em Cabo Verde",
    template: "%s | Electro Fortes",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "electricista Cabo Verde",
    "instalação elétrica Cabo Verde",
    "manutenção elétrica São Vicente",
    "reparação elétrica urgência",
    "painéis solares Cabo Verde",
    "videovigilância CCTV Cabo Verde",
    "iluminação eventos Cabo Verde",
    "quadros elétricos",
    "Electro Fortes",
    "electricista São Vicente",
    "electricista Santiago",
    "electricista Sal",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Electro Fortes — Electricistas Certificados em Cabo Verde",
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Electro Fortes — Soluções Elétricas em Cabo Verde",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Electro Fortes — Electricistas Certificados em Cabo Verde",
    description: DEFAULT_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ElectricalContractor",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logoef.png`,
  image: `${SITE_URL}/fotoeletro.png`,
  description: DEFAULT_DESCRIPTION,
  telephone: "+238-993-1331",
  email: "geral@eletrofortes.cv",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mindelo",
    addressRegion: "São Vicente",
    addressCountry: "CV",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 16.8905,
    longitude: -24.9806,
  },
  areaServed: {
    "@type": "Country",
    name: "Cabo Verde",
  },
  priceRange: "$$",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "13:00",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços Elétricos",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Instalação Elétrica Residencial" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Instalação Elétrica Comercial" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Manutenção Preventiva" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Reparação e Urgências Elétricas" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Quadros Elétricos" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Iluminação LED" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Painéis Solares Fotovoltaicos" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Videovigilância CCTV" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Iluminação para Eventos" } },
    ],
  },
  sameAs: [],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <Header />
        <main className="pt-16">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
