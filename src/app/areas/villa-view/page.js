import Link from "next/link";
import { CheckCircle2, MapPin, ShieldCheck, ArrowRight, PhoneCall } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import InquiryForm from "@/components/InquiryForm";
import ReviewsSection from "@/components/ReviewsSection";
import { FEATURED_ESTATE_PAGES, SERVICE_LANDING_PAGES, SITE_CONFIG } from "@/lib/routesData";

const SLUG = "villa-view";
const estate = FEATURED_ESTATE_PAGES.find((item) => item.slug === SLUG) || FEATURED_ESTATE_PAGES[0];
const siblingEstates = FEATURED_ESTATE_PAGES.filter((item) => item.slug !== estate.slug);

const HERO_HIGHLIGHTS_BY_ESTATE = {
  "green-park": [
    "7 Completed Moves in Green Park",
    "Beds Spread & Curtains Hung",
    "Bungalows, Guest Houses & Mansionettes",
    "~5-Min Gate Pass Clearance"
  ],
  "villa-view": [
    "23 Completed Moves in Villa View",
    "Floor, Wall & Doorway Protection",
    "Full Room Arrangement on Arrival",
    "Naivasha, Nairobi, Nakuru & Kiambu"
  ],
  "panda": [
    "13 Completed Moves in Panda",
    "Multi-Layer Sofa & Appliance Wrap",
    "Bed, Wardrobe & Modular Assembly",
    "Local & Two-Way Highway Shifts"
  ]
};

const heroHighlights = HERO_HIGHLIGHTS_BY_ESTATE[estate.slug] || estate.whatWeHandle.slice(0, 4);

const REQUIRED_SERVICE_SLUGS = [
  "full-house-moving",
  "same-building-moves",
  "furniture-transport",
  "packing-and-wrapping"
];

const linkedServices = SERVICE_LANDING_PAGES.filter((item) =>
  REQUIRED_SERVICE_SLUGS.includes(item.slug)
);

const corridorLinks = [
  { href: '/naivasha-to-nairobi-movers', label: 'Naivasha to Nairobi' },
  { href: '/naivasha-to-nakuru-movers', label: 'Naivasha to Nakuru' }
];

export const metadata = {
  title: estate.metaTitle,
  description: estate.metaDescription
};

export default function EstateLandingPage() {
  const movingCompanySchema = {
    "@context=": "https://schema.org",
    "@type=": "MovingCompany",
    "@id": `${SITE_CONFIG.domain}/areas/${estate.slug}#moving-company`,
    name: SITE_CONFIG.businessName,
    url: `${SITE_CONFIG.domain}/areas/${estate.slug}`,
    telephone: SITE_CONFIG.phoneInternational,
    email: SITE_CONFIG.email,
    areaServed: {
      "@type=": "Place",
      name: `${estate.name}, Naivasha, Kenya`
    },
    address: {
      "@type=": "PostalAddress",
      addressLocality: "Naivasha",
      addressRegion: "Nakuru County",
      addressCountry: "KE"
    }
  };

  const faqSchema = {
    "@context=": "https://schema.org",
    "@type=": "FAQPage",
    mainEntity: estate.faqs.map((item) => ({
      "@type=": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type=": "Answer",
        text: item.a
      }
    }))
  };

  const breadcrumbSchema = {
    "@context=": "https://schema.org",
    "@type=": "BreadcrumbList",
    itemListElement: [
      {
        "@type=": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_CONFIG.domain
      },
      {
        "@type=": "ListItem",
        position: 2,
        name: "Areas",
        item: `${SITE_CONFIG.domain}/#coverage`
      },
      {
        "@type=": "ListItem",
        position: 3,
        name: estate.name,
        item: `${SITE_CONFIG.domain}/areas/${estate.slug}`
      }
    ]
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(movingCompanySchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <SiteHeader quoteHref="#estate-quote" />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-[#163759] text-white min-h-[calc(100svh-4.5rem)] flex flex-col py-8 sm:py-10">
          <img
            src={encodeURI("/Images/Swift Movers Hero Image.webp")}
            alt="Swift Relocation Movers fleet serving Naivasha residential estates"
            className="absolute inset-0 h-full w-full object-cover object-[58%_center]"
          fetchPriority="high" />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#122d49]/80 via-[#122d49]/70 to-[#122d49]/88"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 flex-1 flex flex-col justify-between gap-8">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FDB913]/50 bg-[#122d49]/80 px-3 py-1 text-xs font-semibold text-[#FDB913]">
                <MapPin className="h-3.5 w-3.5" />
                {estate.name}, Naivasha
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                {estate.h1}
              </h1>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed max-w-2xl">
                {estate.subheading} {estate.intro}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs font-semibold text-white max-w-2xl">
                {heroHighlights.map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#FDB913] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-auto w-full">
              <InquiryForm
                compact
                id="estate-quote"
                initialPickup={`${estate.name}, Naivasha`}
              />
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-14 space-y-12">
          <section className="space-y-4 max-w-3xl">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
              What we handle in {estate.name}
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-800">
              {estate.whatWeHandle.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#b45309] shrink-0 mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 max-w-4xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b45309]">
              <ShieldCheck className="h-4 w-4" />
              <span>Gate &amp; Security Protocol</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
              Gate pass and security in {estate.name}
            </h2>
            {estate.gatePassParagraphs.map((para) => (
              <p key={para} className="text-sm text-slate-700 leading-relaxed">
                {para}
              </p>
            ))}
          </section>

          <section className="space-y-5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
              Frequently Asked Questions in {estate.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {estate.faqs.map((item) => (
                <div
                  key={item.q}
                  className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2"
                >
                  <h3 className="text-sm sm:text-base font-bold text-[#1E4976]">{item.q}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-slate-200 pt-10">
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-[#1E4976]">Related Moving Services</h2>
              <ul className="space-y-2 text-sm font-semibold">
                {linkedServices.map((srv) => (
                  <li key={srv.slug}>
                    <Link
                      href={`/services/${srv.slug}`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-[#1E4976] hover:text-[#b45309]"
                    >
                      <span>{srv.linkLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <div className="space-y-2.5">
                <h2 className="text-lg font-extrabold text-[#1E4976]">Key Corridors</h2>
                <div className="flex flex-wrap gap-2">
                  {corridorLinks.map((route) => (
                    <Link
                      key={route.href}
                      href={route.href}
                      className="inline-flex min-h-[40px] items-center rounded-xl border border-[#1E4976]/20 bg-[#1E4976]/5 px-3.5 py-2 text-xs font-bold text-[#1E4976] hover:bg-[#1E4976]/10"
                    >
                      {route.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <h2 className="text-lg font-extrabold text-[#1E4976]">Other Featured Naivasha Estates</h2>
                <div className="flex flex-wrap gap-2">
                  {siblingEstates.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/areas/${item.slug}`}
                      className="inline-flex min-h-[40px] items-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#1E4976] underline decoration-[#1E4976]/30 underline-offset-4 hover:bg-slate-100"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-2xl bg-[#1E4976] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl font-extrabold">{estate.ctaText}</h2>
              <p className="text-xs text-slate-200">{SITE_CONFIG.hoursLabel}</p>
            </div>
            <a
              href={`tel:${SITE_CONFIG.phoneInternational}`}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#B45309] px-5 py-3 text-sm font-bold text-white hover:bg-[#e08212] transition-colors shrink-0"
            >
              <PhoneCall className="h-4 w-4" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
          </section>
        </div>
      </main>

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 pb-12">
          <ReviewsSection
            heading={`Verified Reviews for ${estate.name}, Naivasha`}
            subheading={`No unverified reviews are published for ${estate.name}. Visit our Google Business profile to view or leave a review after your move.`}
            contextLabel={`${estate.name}, Naivasha`}
            reviews={[]}
          />
        </div>
      <SiteFooter />
    </div>
  );
}