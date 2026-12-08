import Link from "next/link";
import { CheckCircle2, Route, ArrowRight, PhoneCall } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import InquiryForm from "@/components/InquiryForm";
import { CORRIDORS, FEATURED_ESTATE_PAGES, SERVICE_LANDING_PAGES, SITE_CONFIG } from "@/lib/routesData";

const SLUG = "naivasha-to-mombasa-movers";
const corridor = CORRIDORS.find((item) => item.slug === SLUG) || CORRIDORS[0];
const siblingCorridors = CORRIDORS.filter((item) => item.slug !== corridor.slug).slice(0, 6);

export const metadata = {
  title: `Movers from Naivasha to ${corridor.town} & ${corridor.town} to Naivasha | ${SITE_CONFIG.businessName}`,
  description: corridor.summary
};

export default function CorridorLandingPage() {
  const movingCompanySchema = {
    "@context=": "https://schema.org",
    "@type=": "MovingCompany",
    "@id": `${SITE_CONFIG.domain}/${corridor.slug}#moving-company`,
    name: SITE_CONFIG.businessName,
    url: `${SITE_CONFIG.domain}/${corridor.slug}`,
    telephone: SITE_CONFIG.phoneInternational,
    email: SITE_CONFIG.email,
    areaServed: [
      { "@type": "Place", name: 'Naivasha, Kenya' },
      { "@type=": "Place", name: `${corridor.town}, Kenya` }
    ],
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
    mainEntity: corridor.faqs.map((item) => ({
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
      { "@type": "ListItem", position: 1, name: 'Home', item: SITE_CONFIG.domain },
      { "@type": "ListItem", position: 2, name: 'Coverage', item: `${SITE_CONFIG.domain}/#coverage` },
      { "@type=": "ListItem", position: 3, name: corridor.label, item: `${SITE_CONFIG.domain}/${corridor.slug}` }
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

      <SiteHeader quoteHref="#corridor-quote" />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-[#163759] text-white min-h-[calc(100svh-4.5rem)] flex flex-col py-8 sm:py-10">
          <img
            src={encodeURI("/Images/Swift Movers Hero Image.webp")}
            alt={`Swift Relocation Movers fleet serving ${corridor.label}`}
            className="absolute inset-0 h-full w-full object-cover object-[58%_center]"
          fetchPriority="high" />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#122d49]/80 via-[#122d49]/70 to-[#122d49]/88"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 flex-1 flex flex-col justify-between gap-8">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FDB913]/50 bg-[#122d49]/80 px-3 py-1 text-xs font-semibold text-[#FDB913]">
                <Route className="h-3.5 w-3.5" />
                Two-Way Corridor: {corridor.label}
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                Movers from Naivasha to {corridor.town} &amp; {corridor.town} to Naivasha
              </h1>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed max-w-2xl">
                {corridor.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs font-semibold text-white max-w-2xl">
                {corridor.highlights.map((item) => (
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
                id="corridor-quote"
                initialPickup="Naivasha"
                initialDropoff={corridor.town}
                initialMoveCategory="two_way_kenya"
              />
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-14 space-y-12">
          <section className="space-y-3 max-w-3xl">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
              Planning a Move on {corridor.label}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {corridor.routeProfile}
            </p>
          </section>

          <section className="space-y-4 max-w-3xl">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
              What We Handle Between Naivasha and {corridor.town}
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-800">
              {corridor.whatWeHandle.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#b45309] shrink-0 mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
              {corridor.label} Moving Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {corridor.faqs.map((item) => (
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
              <h2 className="text-lg font-extrabold text-[#1E4976]">Services &amp; Naivasha Estates</h2>
              <ul className="space-y-2 text-sm font-semibold">
                {SERVICE_LANDING_PAGES.slice(0, 4).map((srv) => (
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
              <div className="flex flex-wrap gap-2 pt-2">
                {FEATURED_ESTATE_PAGES.map((estate) => (
                  <Link
                    key={estate.slug}
                    href={`/areas/${estate.slug}`}
                    className="inline-flex min-h-[40px] items-center rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-[#1E4976] hover:bg-slate-100"
                  >
                    {estate.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-[#1E4976]">Other Two-Way Corridors</h2>
              <div className="flex flex-wrap gap-2">
                {siblingCorridors.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/${item.slug}`}
                    className="inline-flex min-h-[40px] items-center rounded-xl border border-[#1E4976]/20 bg-[#1E4976]/5 px-3.5 py-2 text-xs font-bold text-[#1E4976] hover:bg-[#1E4976]/10"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <section className="rounded-2xl bg-[#1E4976] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl font-extrabold">
                Book a two-way move on {corridor.label}
              </h2>
              <p className="text-xs text-slate-200">
                {SITE_CONFIG.hoursLabel}  Call or WhatsApp {SITE_CONFIG.phoneDisplay}  M-Pesa accepted
              </p>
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

      <SiteFooter />
    </div>
  );
}