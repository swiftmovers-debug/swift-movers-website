import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, Route, ArrowRight, PhoneCall, Truck, Clock, MapPin, ShieldCheck } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import InquiryForm from "@/components/InquiryForm";
import { CORRIDORS, FEATURED_ESTATE_PAGES, MOVE_TIME_BENCHMARKS, SERVICE_LANDING_PAGES, SITE_CONFIG } from "@/lib/routesData";

export const dynamicParams = false;

export function generateStaticParams() {
  return CORRIDORS.map((item) => ({ corridor: item.slug }));
}

export async function generateMetadata({ params }) {
  const { corridor: slug } = await params;
  const corridor = CORRIDORS.find((item) => item.slug === slug);
  if (!corridor) return {};

  const canonicalPath = `/${corridor.slug}`;
  const ogImage = "/Images/Swift Movers Hero Image.webp";

  return {
    title: { absolute: corridor.metaTitle },
    description: corridor.metaDescription,
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: "website",
      locale: "en_KE",
      url: `${SITE_CONFIG.domain}${canonicalPath}`,
      siteName: SITE_CONFIG.businessName,
      title: corridor.metaTitle,
      description: corridor.metaDescription,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.businessName} enclosed moving truck and crew on the ${corridor.label} route`
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: corridor.metaTitle,
      description: corridor.metaDescription,
      images: [ogImage]
    }
  };
}

export default async function CorridorLandingPage({ params }) {
  const { corridor: slug } = await params;
  const corridor = CORRIDORS.find((item) => item.slug === slug);
  if (!corridor) notFound();

  const pageUrl = `${SITE_CONFIG.domain}/${corridor.slug}`;
  const orgId = `${SITE_CONFIG.domain}/#organization`;

  const graphSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: corridor.metaTitle,
        description: corridor.metaDescription,
        dateModified: corridor.lastUpdated,
        isPartOf: { "@id": `${SITE_CONFIG.domain}/#website` }
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: `${corridor.label} Moving Service`,
        serviceType: "House & Apartment Relocation",
        provider: { "@id": orgId },
        areaServed: [
          { "@type": "City", name: "Naivasha" },
          { "@type": "City", name: corridor.town }
        ],
        url: pageUrl
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
          { "@type": "ListItem", position: 2, name: "Routes", item: `${SITE_CONFIG.domain}/routes` },
          { "@type": "ListItem", position: 3, name: corridor.label, item: pageUrl }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: corridor.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a
          }
        }))
      }
    ]
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graphSchema).replace(/</g, "\\u003c") }}
      />

      <SiteHeader quoteHref="#corridor-quote" />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-[#163759] text-white py-8 sm:py-10">
          <Image
            src="/Images/Swift Movers Hero Image.webp"
            alt={`${SITE_CONFIG.businessName} enclosed moving truck and crew serving ${corridor.label}`}
            fill
            priority
            className="object-cover object-[58%_center]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#122d49]/85 via-[#122d49]/75 to-[#122d49]/90"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 space-y-6">
            <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-200 flex flex-wrap items-center gap-1.5">
              <Link href="/" className="hover:text-[#FDB913] underline-offset-2 hover:underline">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/routes" className="hover:text-[#FDB913] underline-offset-2 hover:underline">Routes</Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#FDB913]">{corridor.label}</span>
            </nav>

            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FDB913]/50 bg-[#122d49]/80 px-3 py-1 text-xs font-semibold text-[#FDB913]">
                <Route className="h-3.5 w-3.5" />
                <span>Two-Way Corridor</span>
                <span aria-hidden="true">·</span>
                <span>{corridor.label}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                Movers from Naivasha to {corridor.town} &amp; {corridor.town} to Naivasha
              </h1>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed max-w-2xl">
                {corridor.shortAnswer}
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

            <div className="w-full">
              <InquiryForm
                compact
                id="corridor-quote"
                initialPickup="Naivasha"
                initialDropoff={corridor.town}
                initialMoveCategory="cross_country"
              />
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-14 space-y-12">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
                Route Facts: {corridor.label}
              </h2>
              {corridor.lastUpdated && (
                <span className="text-xs font-semibold text-slate-500">
                  Updated {corridor.lastUpdated}
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              <div className="rounded-xl bg-slate-50 p-4 border border-slate-100 space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#1E4976]" /> Distance &amp; Drive Time
                </p>
                <p className="font-bold text-slate-900">{corridor.facts.distance}</p>
                <p className="text-xs text-slate-600">{corridor.facts.driveTime} · {corridor.facts.scheduleType}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 border border-slate-100 space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-[#1E4976]" /> Truck &amp; Crew
                </p>
                <p className="font-bold text-slate-900">{corridor.facts.vehicleAndCrew}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 border border-slate-100 space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#1E4976]" /> Moves &amp; Return Leg
                </p>
                <p className="font-bold text-slate-900">{corridor.facts.movesCompleted} Moves Completed</p>
                <p className="text-xs text-slate-600">{corridor.facts.returnLeg}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 border border-slate-100 space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#1E4976]" /> Starting Corridor Rates
                </p>
                <p className="text-xs font-semibold text-slate-800">{corridor.facts.startingPrices}</p>
                      <p className="mt-1 text-[11px] text-slate-500">Rates reviewed {SITE_CONFIG.pricesReviewedDate}</p>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-extrabold text-[#1E4976]">
                Who This Corridor Serves &amp; Real Scenarios
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                Usual household profile: <strong>{corridor.facts.usualCustomer}</strong>.
              </p>
              <div className="space-y-3">
                {corridor.scenarios.map((sc) => (
                  <div key={sc.title} className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                    <h3 className="text-sm font-bold text-slate-900">{sc.title}</h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-700 leading-relaxed">{sc.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-extrabold text-[#1E4976]">
                Route Conditions &amp; Pricing Factors
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">{corridor.routeConditions}</p>
              <p className="text-sm text-slate-700 leading-relaxed">{corridor.priceDrivers}</p>
              <div className="rounded-xl bg-amber-50/70 border border-amber-200/80 p-4 text-xs sm:text-sm text-slate-800">
                <strong>Route Proof:</strong> {corridor.proof.jobNote}
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
            <div className="space-y-1.5">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
                How We Estimate Move Time &amp; Settle Your Home
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                {MOVE_TIME_BENCHMARKS.settledValueSummary}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Prep &amp; Wrapping</p>
                <p className="mt-1 text-base font-extrabold text-[#1E4976]">Tailored to Load</p>
                <p className="mt-1 text-xs text-slate-600">Protective wrapping, disassembly &amp; truck loading scaled to your items</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Corridor Schedule</p>
                <p className="mt-1 text-base font-extrabold text-[#1E4976]">{corridor.facts.scheduleType}</p>
                <p className="mt-1 text-xs text-slate-600">{corridor.facts.driveTime} across {corridor.facts.distance}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Room Arrangement</p>
                <p className="mt-1 text-base font-extrabold text-[#1E4976]">Ready to Live In</p>
                <p className="mt-1 text-xs text-slate-600">Beds spread, curtains fitted &amp; kitchen, sitting and bedroom spaces set up</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              <strong>What Shifts the Clock:</strong> Trucks average ~{MOVE_TIME_BENCHMARKS.averageTruckSpeedKmh} km/h in clear flow, and {MOVE_TIME_BENCHMARKS.variables.charAt(0).toLowerCase() + MOVE_TIME_BENCHMARKS.variables.slice(1)}
            </p>

            {corridor.slug === "naivasha-to-nakuru-movers" && (
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1">
                <p className="text-xs sm:text-sm font-extrabold text-[#1E4976]">
                  {MOVE_TIME_BENCHMARKS.nakuruCaseStudy.title}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-900">
                  {MOVE_TIME_BENCHMARKS.nakuruCaseStudy.breakdown}
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {MOVE_TIME_BENCHMARKS.nakuruCaseStudy.detail}
                </p>
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-extrabold text-[#1E4976]">
              Pickup &amp; Drop-Off Areas ({corridor.label})
            </h2>
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Naivasha Pickup Areas</p>
              <p className="text-sm text-slate-700 leading-relaxed">
                {SITE_CONFIG.naivashaPickupAreas.join(", ")}.
              </p>
            </div>
            {corridor.gilgilPickupAreas && (
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Gilgil Two-Way Pickup Areas</p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {corridor.gilgilPickupAreas.join(", ")}.
                </p>
              </div>
            )}
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{corridor.town} Corridor Areas</p>
              <p className="text-sm text-slate-700 leading-relaxed">
                {corridor.destinationAreas.join(", ")}.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
              Frequently Asked Questions: {corridor.label}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {corridor.faqs.map((item) => (
                <article key={item.q} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
                  <h3 className="text-sm sm:text-base font-bold text-[#1E4976]">{item.q}</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{item.a}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-slate-200 pt-10">
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-[#1E4976]">Nearby Corridors &amp; Core Services</h2>
              <div className="flex flex-wrap gap-2">
                {corridor.related.map((rel) => (
                  <Link
                    key={rel.href}
                    href={rel.href}
                    className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-[#1E4976] hover:text-[#1E4976]"
                  >
                    {rel.label}
                  </Link>
                ))}
                {[SERVICE_LANDING_PAGES[0], SERVICE_LANDING_PAGES[3]].filter(Boolean).map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/services/${srv.slug}`}
                    className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-[#1E4976] hover:text-[#1E4976]"
                  >
                    {srv.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-[#1E4976]">Featured Naivasha Estates</h2>
              <div className="flex flex-wrap gap-2">
                {FEATURED_ESTATE_PAGES.map((est) => (
                  <Link
                    key={est.slug}
                    href={`/areas/${est.slug}`}
                    className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-[#1E4976] hover:text-[#1E4976]"
                  >
                    {est.name}
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <section className="rounded-2xl bg-[#1E4976] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl font-extrabold">
                Book Your {corridor.label} Move via {SITE_CONFIG.paymentMethods.join(", ")}
              </h2>
              <p className="text-xs sm:text-sm text-slate-100">
                {SITE_CONFIG.hoursLabel} · Call or WhatsApp {SITE_CONFIG.phoneDisplay}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`tel:${SITE_CONFIG.phoneInternational}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F7941D] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-slate-950 hover:bg-[#e38310]"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Call {SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href="#corridor-quote"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-white/20"
              >
                <span>Get Quote</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
