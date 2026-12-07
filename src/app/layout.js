import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap"
});

const SITE_URL = "https://swiftmovers.co.ke";
const OG_IMAGE = `${SITE_URL}/Images/Swift%20Movers%20Hero%20Image.jpg`;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "House Movers in Naivasha | Packing & Furniture Transport",
  description:
    "Naivasha house moving, furniture & new shop furniture transport, packing & wrapping, and commercial haulage. Call/WhatsApp 0113 769 913 for a free quote.",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: SITE_URL,
    siteName: "Swift Relocation Movers",
    title: "House Movers in Naivasha | Packing & Furniture Transport",
    description:
      "Two-way moves to and from Naivasha and across Kenya. 113 completed moves, 10-person crew (8 men, 2 women), Mon-Sat 24/7. Call 0113 769 913.",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Swift Relocation Movers fleet and relocation crew in Naivasha"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "House Movers in Naivasha | Packing & Furniture Transport",
    description:
      "House moving, furniture & shop furniture transport, and packing in Naivasha and across Kenya. Call/WhatsApp 0113 769 913.",
    images: [OG_IMAGE]
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/Images/Swift Movers Logo.png", type: "image/png" }
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" }
    ]
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MovingCompany",
  name: "Swift Relocation Movers",
  url: SITE_URL,
  telephone: "+254113769913",
    foundingDate: "2023",
  sameAs: [
    "https://share.google/QugVQnZVMZXYPfFPY",
    "https://www.facebook.com/swiftmoverslogistics/",
    "https://www.tiktok.com/@swift.movers.nvs"
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "00:00",
      closes: "23:59"
    }
  ],
  description:
    "House moving, same-building apartment shifts, furniture transport, new shop furniture moving, packing and wrapping, and commercial/container transport in Naivasha and across Kenya.",
  areaServed: [
    { "@type": "City", name: "Naivasha" },
    { "@type": "AdministrativeArea", name: "Nakuru County" },
    { "@type": "Country", name: "Kenya" }
  ],
  knowsAbout: [
    "House Moving and Apartment Relocation",
    "Same-Building and Same-Apartment Moves",
    "Furniture Transport and New Shop Furniture Delivery",
    "Packing, Wrapping and Room Setup",
    "Office, Commercial, Pickup, Flatbed and Hydraulic Container Transport"
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-KE" className={`${inter.variable} ${plusJakarta.variable} scroll-smooth`}>
      <body className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased pb-16 sm:pb-0 selection:bg-emerald-100 selection:text-emerald-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}