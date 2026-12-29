import { MobileBottomBar } from "@/components/SiteChrome";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/routesData";
import Script from "next/script";
import NewYearCountdownBanner from "@/components/NewYearCountdownBanner";

const SITE_URL = SITE_CONFIG.domain;
const OG_IMAGE = "/Images/Swift Movers Hero Image.webp";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "House & Office Movers in Naivasha | Packing & Transport",
    template: "%s | Swift Movers"
  },
  description: `Trusted house movers in Naivasha with ${SITE_CONFIG.completedMoves} completed moves. Full house moving, same-building shifts, shop furniture transport, packing & wrapping, and hydraulic flatbed container transport across Kenya. ${SITE_CONFIG.hoursLabel}.`,
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: SITE_URL,
    siteName: SITE_CONFIG.businessName,
    title: "House & Office Movers in Naivasha | Packing & Transport",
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
    title: "House & Office Movers in Naivasha | Packing & Transport",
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
        <Script id="google-tag-manager" strategy="afterInteractive">{`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-5KPPZ6R6');
        `}</Script>
      </head>
      <body className="bg-slate-50 text-slate-900 antialiased">
        <NewYearCountdownBanner />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5KPPZ6R6"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>{children}
                <MobileBottomBar />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}