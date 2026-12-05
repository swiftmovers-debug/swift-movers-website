import Link from "next/link";
import { MapPin, Truck, ShieldCheck, CheckCircle2, PhoneCall } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import InquiryForm from "@/components/InquiryForm";

const PHONE_DISPLAY = process.env.NEXT_PUBLIC_PHONE_DISPLAY || "0113 769 913";
const PHONE_TEL = "tel:+254113769913";

export default function RouteLandingPage({
  origin,
  destination,
  headline,
  subheadline,
  corridorSummary,
  highlights,
  destinationsList,
  formId
}) {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${origin} to ${destination} Relocation Service`,
    serviceType: "Home and Office Relocation",
    provider: {
      "@type": "MovingCompany",
      name: "Swift Relocation Movers",
      telephone: "+254113769913",
      url: "https://swiftmovers.co.ke"
    },
    areaServed: [
      { "@type": "City", name: origin },
      { "@type": "City", name: destination }
    ],
    description: subheadline
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `How do I book movers from ${origin} to ${destination}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Complete the quote form on this page with your property size, pickup and drop-off floors, and preferred date to get an instant reference code, or call/WhatsApp 0113 769 913.`
        }
      },
      {
        "@type": "Question",
        name: `Does Swift Relocation Movers help with packing and room arrangement on ${origin} to ${destination} moves?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Yes. Our services cover wrapping, packing, loading, transport, unloading, unpacking, and room arranging—including curtain fitting, kitchen arrangement, spreading beds, and closet arrangement where requested.`
        }
      }
    ]
  };

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <SiteHeader quoteHref={`#${formId}`} />

      <main className="flex-1">
        <section className="bg-[#163759] text-white py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FDB913]/50 bg-[#122d49]/80 px-3 py-1 text-xs font-semibold text-[#FDB913]">
              <MapPin className="h-3.5 w-3.5" />
              {origin} → {destination} Relocation Corridor
            </div>
            <h1 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight max-w-3xl">
              {headline}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
              {subheadline}
            </p>
          </div>
        </section>

        <section className="py-12 sm:py-14 mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F7941D]">
                <Truck className="h-4 w-4" />
                Corridor Overview
              </div>
              <h2 className="text-xl font-extrabold text-[#1E4976]">
                Moving From {origin} to {destination}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{corridorSummary}</p>

              <ul className="space-y-2.5 text-sm text-slate-800 pt-1">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#F7941D] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F7941D]">
                <ShieldCheck className="h-4 w-4" />
                Drop-Off Areas Covered
              </div>
              <p className="text-xs text-slate-600">
                Common {destination} destinations we serve on this route:
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {destinationsList.map((area) => (
                  <span
                    key={area}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                <Link href="/about" className="font-bold text-[#1E4976] hover:text-[#F7941D]">
                  About Us →
                </Link>
                <Link href="/services" className="font-bold text-[#1E4976] hover:text-[#F7941D]">
                  Services →
                </Link>
                <Link href="/contact" className="font-bold text-[#1E4976] hover:text-[#F7941D]">
                  Contact Us →
                </Link>
                <a href={PHONE_TEL} className="inline-flex items-center gap-1 font-bold text-[#1E4976] hover:text-[#F7941D]">
                  <PhoneCall className="h-3.5 w-3.5 text-[#F7941D]" />
                  {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm
              id={formId}
              initialPickup={origin}
              initialDropoff={destination}
              initialMoveCategory="cross_country"
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
