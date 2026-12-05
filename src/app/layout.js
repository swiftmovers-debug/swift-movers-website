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

export const metadata = {
  icons: {
    icon: [
      { url: "/Images/Swift Movers Logo.jpeg", type: "image/jpeg" }
    ],
    shortcut: "/Images/Swift Movers Logo.jpeg",
    apple: "/Images/Swift Movers Logo.jpeg"
  },
  title: "Swift Relocation Movers | Home & Office Relocation in Naivasha & Across Kenya",
  description:
    "Trusted home, apartment, and office relocation movers in Naivasha, Nakuru County, and nationwide across Kenya. Careful packing, floor-to-floor moving, and fast online quotes.",
  keywords: [
    "Swift Relocation Movers",
    "Movers in Naivasha",
    "House Moving Naivasha",
    "Apartment Movers Naivasha",
    "Office Relocation Kenya",
    "Cross-Country Movers Kenya"
  ]
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MovingCompany",
  name: "Swift Relocation Movers",
  telephone: "+254113769913",
  description:
    "Professional residential, apartment, and commercial relocation movers based in Naivasha and serving routes across Kenya.",
  areaServed: [
    { "@type": "City", name: "Naivasha" },
    { "@type": "AdministrativeArea", name: "Nakuru County" },
    { "@type": "Country", name: "Kenya" }
  ],
  knowsAbout: [
    "Residential Relocation",
    "Apartment Moving",
    "Office and Commercial Relocation",
    "Protective Packing and Furniture Transport"
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable} scroll-smooth`}>
      <body className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased selection:bg-emerald-100 selection:text-emerald-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

