import { MobileBottomBar } from "@/components/SiteChrome";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/routesData";

const SITE_URL = SITE_CONFIG.domain;
const OG_IMAGE = "/Images/Swift Movers Hero Image.webp";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "House & Office Movers in Naivasha | Packing, Moving, Arranging & Furniture Transport",
    template: "%s | Swift Relocation Movers"
  },
  description: `Trusted house movers in Naivasha with ${SITE_CONFIG.completedMoves} completed moves. Full house moving, same-building shifts, shop furniture transport, packing & wrapping, and hydraulic flatbed container transport across Kenya. ${SITE_CONFIG.hoursLabel}.`,
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: SITE_URL,
    siteName: SITE_CONFIG.businessName,
    title: "House & Office Movers in Naivasha | Packing, Moving, Arranging & Furniture Transport",
    description: `Trusted house movers in Naivasha with ${SITE_CONFIG.completedMoves} completed moves. Full house moving, same-building shifts, furniture transport, and hydraulic flatbed container transport. ${SITE_CONFIG.hoursLabel}.`,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Swift Relocation Movers trucks and crew in Naivasha, Kenya"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "House & Office Movers in Naivasha | Packing, Moving, Arranging & Furniture Transport",
    description: `Trusted house movers in Naivasha with ${SITE_CONFIG.completedMoves} completed moves. ${SITE_CONFIG.hoursLabel}.`,
    images: [OG_IMAGE]
  },
  robots: {
    index: true,
    follow: true
  }
};

const movingCompanyJsonLd = {
  "@context": "https://schema.org",
  "@type": "MovingCompany",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_CONFIG.businessName,
  url: SITE_URL,
  logo: `${SITE_URL}${encodeURI("/Images/Swift Movers Logo.webp")}`,
  image: `${SITE_URL}${encodeURI(OG_IMAGE)}`,
  telephone: SITE_CONFIG.phoneInternational,
  email: SITE_CONFIG.email,
  foundingDate: SITE_CONFIG.foundingYear,
  priceRange: "$",
  currenciesAccepted: "KES",
  paymentAccepted: SITE_CONFIG.paymentMethods.join(", "),
  sameAs: [
    "https://share.google/QugVQnZVMZXYPfFPY",
    "https://www.facebook.com/swiftmoverslogistics/",
    "https://www.tiktok.com/@swift.movers.nvs"
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Naivasha",
    addressRegion: "Nakuru County",
    addressCountry: "KE"
  },
  areaServed: [
    { "@type": "City", name: 'Naivasha' },
    { "@type": "AdministrativeArea", name: 'Nakuru County' },
    { "@type": "Country", name: 'Kenya' }
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      opens: "00:00",
      closes: "23:59"
    }
  ]
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_CONFIG.businessName,
  inLanguage: "en-KE",
  publisher: { "@id": `${SITE_URL}/#organization` }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(movingCompanyJsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="bg-slate-50 text-slate-900 antialiased">{children}
        <MobileBottomBar /></body>
    </html>
  );
}