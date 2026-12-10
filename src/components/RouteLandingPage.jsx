import Link from "next/link";
import { Truck, ShieldCheck, CheckCircle2, PhoneCall, ArrowLeftRight } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import HeroWithFloatingQuote from "@/components/HeroWithFloatingQuote";
import InquiryForm from "@/components/InquiryForm";

const PHONE_DISPLAY = process.env.NEXT_PUBLIC_PHONE_DISPLAY || "0113 769 913";
const PHONE_TEL = "tel:+254113769913";

const CORRIDOR_GALLERY = [
  {
    src: "/Images/Swift Movers Packaging.webp",
    alt: "Swift Relocation Movers protective wrapping for highway relocation",
    label: "Protective Wrapping"
  },
  {
    src: "/Images/Swift Movers Team Loading Lorry.webp",
    alt: "Swift Relocation Movers crew loading a truck for inter-town transit",
    label: "Disciplined Loading"
  },
  {
    src: "/Images/Swift Movers Team Unloading a Truck.webp",
    alt: "Swift Relocation Movers crew unloading carefully at the destination",
    label: "Careful Unloading"
  }
];

export default function RouteLandingPage({
  origin,
  destination,
  headline,
  subheadline,
  corridorSummary,
  highlights,
  destinationsList,
  formId,
  heroImage = "/Images/Swift Movers Truck.webp"
}) {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${origin} to ${destination} & ${destination} to ${origin} Relocation Service`,
    serviceType: "Two-Way Home and Office Relocation",
    provider: {
      "@type": "MovingCompany",
      name: "Swift Relocation Movers",
      telephone: "+254113769913",
      url: "https://swiftmovers.co.ke"
    },
    areaServed: [
      { "@type": "City", name: origin },
      { "@type": "City", name: destination },
      { "@type": "Country", name: 'Kenya' }
    ],
    description: subheadline
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Do you handle moves both ways between ${origin} and ${destination}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Yes. We handle relocations from ${origin} to ${destination}, from ${destination} back into ${origin}, and from any town across Kenya into Naivasha. Use the Swap button in the quick quote bar to flip pickup and drop-off.`
        }
      },
      {
        "@type": "Question",
        name: `Does Swift Relocation Movers help with packing and room arrangement on ${origin} " ${destination} moves?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Yes. Our house moving and house shifting services cover wrapping, packing, loading, canter or truck transport, unloading, unpacking, and room arranging"including curtain fitting, kitchen arrangement, spreading beds, and closet arrangement where requested.`
        }
      },
      {
        "@type": "Question",
        name: `Can I book same-day or short-notice house moving between ${origin} and ${destination}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Yes, subject to truck and crew availability. Submit the quote form or call/WhatsApp us directly to check same-day or scheduled two-way slots between ${origin} and ${destination}.`
        }
      }
    ]
  };

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader quoteHref={`#${formId}`} />

      <main className="flex-1">
        <HeroWithFloatingQuote
          badgeText={`${origin} " ${destination} Two-Way Corridor`}
          title={headline}
          subtitle={subheadline}
          heroImage={heroImage}
          heroAlt={`${origin} and ${destination} two-way relocation movers`}
          initialPickup={origin}
          initialDropoff={destination}
          initialMoveCategory="cross_country"
          fullFormAnchor={`#${formId}`}
        />

        <section className="py-10 sm:py-12 mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
              <img
                src={encodeURI(heroImage)}
                alt={`Swift Relocation Movers fleet serving ${origin} and ${destination}`}
                className="h-52 w-full object-cover object-center"
              />
              <div className="p-4 flex items-center justify-between gap-2 bg-slate-50 border-t border-slate-100">
                <span className="text-xs font-extrabold text-[#1E4976]">
                  {origin} " {destination} &amp; Nationwide
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F7941D]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#1E4976]">
                  <ArrowLeftRight className="h-3 w-3 text-[#F7941D]" />
                  Both Directions
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b45309]">
                <Truck className="h-4 w-4" />
                Two-Way Corridor Overview
              </div>
              <h2 className="text-xl font-extrabold text-[#1E4976]">
                Moving Between {origin} &amp; {destination} (Both Ways)
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{corridorSummary}</p>
              <p className="text-xs text-slate-600 leading-relaxed rounded-xl bg-slate-50 border border-slate-200/80 p-3">
                <strong className="text-[#1E4976]">Relocating into Naivasha?</strong> We also handle inbound moves from {destination} and any other town in Kenya directly into Naivasha estates. Use the <strong>Swap</strong> button in the quick quote bar above or enter your pickup town below.
              </p>

              <ul className="space-y-2.5 text-sm text-slate-800 pt-1">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#F7941D] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {CORRIDOR_GALLERY.map((photo) => (
                <figure
                  key={photo.label}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs"
                >
                  <img
                    src={encodeURI(photo.src)}
                    alt={photo.alt}
                    className="h-24 w-full object-cover object-center"
                  />
                  <figcaption className="px-2.5 py-2 text-[11px] font-bold text-[#1E4976] leading-tight">
                    {photo.label}
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b45309]">
                <ShieldCheck className="h-4 w-4" />
                Areas Covered on This Route
              </div>
              <p className="text-xs text-slate-600">
                {destination} neighborhoods &amp; all Naivasha estates (Lake View, Mirera, Karagita, Kayole, Kabati, Kihoto &amp; Longonot):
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
                <Link href="/about=" className="font-bold text-[#1E4976] hover:text-[#F7941D]">
                  About Us '
                </Link>
                <Link href="/services=" className="font-bold text-[#1E4976] hover:text-[#F7941D]">
                  Services '
                </Link>
                <Link href="/contact=" className="font-bold text-[#1E4976] hover:text-[#F7941D]">
                  Contact Us '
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