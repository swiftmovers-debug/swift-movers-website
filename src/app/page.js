import {
  Truck,
  PackageCheck,
  MapPin,
  CheckCircle2,
  Building2,
  Sofa,
  Home,
  Container
} from "lucide-react";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import QuickQuoteDock from "@/components/QuickQuoteDock";
import InquiryForm from "@/components/InquiryForm";
import NewYear2027Strip from "@/components/NewYear2027Strip";
import MoveSlideshow from "@/components/MoveSlideshow";
import ReviewsSection from "@/components/ReviewsSection";
import {
  SITE_CONFIG,
  CORRIDORS,
  FEATURED_ESTATE_PAGES,
  GENERAL_NAIVASHA_AREAS,
  SERVICE_LANDING_PAGES
} from "@/lib/routesData";

const HERO_HIGHLIGHTS = [
  "Stress-Free Kitchen, Living & Bedroom Setup",
  "Bed Spreading & Curtain Fitting",
  "Two-Way Moves Across Kenya",
  "Pickups, Trucks & Hydraulic Flatbeds"
];

const SERVICE_ICONS = {
  "full-house-moving": Truck,
  "same-building-moves": Home,
  "furniture-transport": Sofa,
  "packing-and-wrapping": PackageCheck,
  "office-relocation": Building2,
  "container-and-flatbed-transport": Container
};

const INCLUDED_ITEMS = [
  "Protective wrapping materials for furniture, appliances, and delicate items",
  "Furniture disassembly and reassembly where required",
  "Careful loading, transit securing, and offloading",
  "Stress-free house arranging across the kitchen, sitting area, and bedrooms - including spreading beds, fitting curtains, and organizing spaces so you settle in smoothly"
];

const NOT_INCLUDED_ITEMS = [
  "Plumbing, electrical rewiring, or fixed wall installations outside basic room setup",
  "Hazardous, illegal, or perishable/unsealed items",
  "Any add-on outside your agreed scope unless confirmed before loading"
];

const STEPS = [
  {
    number: "1",
    title: "Share Your Move or Transport Details",
    description:
      "Fill the quick form in the hero with your name, phone or WhatsApp, space type, and pickup/drop-off points."
  },
  {
    number: "2",
    title: "Confirm Quote & Vehicle Setup",
    description: `We confirm the right vehicle (pickup, moving truck, or flatbed with hydraulic lift for container transport) and schedule via ${SITE_CONFIG.phoneDisplay}.`
  },
  {
    number: "3",
    title: "Move Day & Room Setup",
    description:
      "Our uniformed crew wraps, loads, hauls, offloads, and arranges your rooms carefully."
  }
];

const WHY_CHOOSE_US = [
  `Based in Naivasha since ${SITE_CONFIG.foundingYear} with ${SITE_CONFIG.yearsExperience} years of hands-on experience and ${SITE_CONFIG.completedMoves} completed moves`,
  `${SITE_CONFIG.crewSummary} delivering stress-free room setup - arranging your kitchen, sitting area, and bedrooms, spreading beds, and fitting curtains`,
  "Two-way coverage across Naivasha estates, from Naivasha to other towns, and from anywhere in Kenya into Naivasha",
  "Container transport via flatbeds with hydraulic lifts to lift containers onto the flatbed, plus pickups and moving trucks",
  `${SITE_CONFIG.hoursLabel}, including same-day and weekend moves when vehicles and crew are open`,
  "Strictly careful handling with a clear damage review and settlement process"
];

const GALLERY_PHOTOS = [
  {
    src: "/Images/Swift Movers Team.webp",
    alt: "Swift Relocation Movers crew in orange uniforms with moving boxes",
    caption: "Uniformed Moving Crew"
  },
  {
    src: "/Images/Swift Movers Team Loading Lorry.webp",
    alt: "Crew wrapping and loading furniture and boxes onto a moving truck",
    caption: "Furniture Wrapping & Truck Loading"
  },
  {
    src: "/Images/Swift Movers Truck.webp",
    alt: "Swift Relocation Movers box truck for Naivasha and highway routes",
    caption: "Box Truck Fleet"
  },
  {
    src: "/Images/Swift Movers Team Uniform 1.webp",
    alt: "Swift Relocation Movers branded orange work coats with Naivasha contact details",
    caption: "Branded Crew Work Coats"
  },
  {
    src: "/Images/3ply and 5ply packaging boxes.webp",
    alt: "Swift Movers 3-ply and 5-ply boxes, cushion roll, corrugated cover and tape in Naivasha",
    caption: "3-Ply & 5-Ply Packing Kits"
  },
  {
    src: "/Images/Swift Movers Team Unloading a Truck.webp",
    alt: "Swift Relocation Movers uniformed crew with boxes and hand truck beside moving lorry",
    caption: "Crew & Truck Dispatch"
  }
];

const PRICING_FACTORS = [
  "Home, office, container, or cargo size (from single furniture items or bedsitters to multi-bedroom houses and commercial loads)",
  "Pickup and drop-off floor levels, stairs, or lift/compound access",
  "Distance within Naivasha or two-way travel across Kenya",
  "Whether you need packing/wrapping materials, disassembly/assembly, or transport only",
  "Vehicle required (pickup, moving truck, or flatbed with hydraulic lift for container transport)"
];

const FAQS = [
  {
    q: "How much does it cost to move house in Naivasha?",
    a: "Pricing depends on home size, floor/stair access, distance within Naivasha, wrapping/packing needs, and required vehicle size. Use Get a Quote or open Detailed Quote with your trip details for an accurate estimate."
  },
  {
    q: "Do you disassemble and assemble furniture?",
    a: "Yes. We disassemble and reassemble beds and applicable furniture as part of our full house moving service, and place items into their rooms."
  },
  {
    q: "Do you provide packing materials?",
    a: "Yes. We provide protective wrapping materials for furniture, appliances, and delicate items during full moves or dedicated packing and wrapping jobs."
  },
  {
    q: "Can you move furniture I bought from a shop?",
    a: "Yes. We transport newly purchased furniture - such as 7-seater sofas, dining sets, coffee tables, beds, and appliances - from shops to your home or across town with protective wrapping."
  },
  {
    q: "Do you move within the same building?",
    a: "Yes. We handle same-building and same-apartment moves in Naivasha and along our routes, with careful wrapping and floor-to-floor handling."
  },
  {
    q: "Do you move outside Naivasha, and where?",
    a: "Yes. We operate two-way moves between Naivasha and towns across Kenya - including Nairobi, Nakuru, Ruiru, Kiambu, Mombasa, Eldoret, Kisumu, Nyeri, Thika, and Gilgil - as well as into Naivasha from other parts of Kenya."
  },
  {
    q: "How far in advance should I book?",
    a: `Booking a few days ahead is ideal for scheduled house or office moves. We are ${SITE_CONFIG.hoursLabel.toLowerCase()} and can accommodate same-day or short-notice requests when trucks and crew are available.`
  },
  {
    q: "Are my items covered if something is damaged?",
    a: "We practice strictly careful handling on every job and follow a structured damage review and settlement process if an issue occurs during our handling."
  },
  {
    q: "What payment methods do you accept?",
    a: `We accept ${SITE_CONFIG.paymentMethods.join(", ")}. Confirm payment details with our team when booking via ${SITE_CONFIG.phoneDisplay} or WhatsApp before move day.`
  }
];

export const metadata = {
  alternates: {
    canonical: "/"
  }
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a
    }
  }))
};

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />

      <SiteHeader quoteHref="#quick-quote" />

      <main className="flex-1">
        {/* Hero with Direct Quick Quote Form */}
        <section className="relative overflow-hidden bg-[#163759] text-white min-h-[calc(100svh-4.5rem)] flex flex-col py-8 sm:py-10">
          <img
            src={encodeURI("/Images/Swift Movers Hero Image.webp")}
            alt="Swift Relocation Movers trucks and crew serving Naivasha and Kenya"
            className="absolute inset-0 h-full w-full object-cover object-[58%_center]"
          fetchPriority="high" />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#122d49]/75 via-[#122d49]/65 to-[#122d49]/85"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 flex-1 flex flex-col justify-between gap-8">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FDB913]/50 bg-[#122d49]/80 px-3 py-1 text-xs font-semibold text-[#FDB913]">
                <MapPin className="h-3.5 w-3.5" />
                Naivasha &amp; Kenya-Wide Moves
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                House &amp; Office Movers in Naivasha: Packing, Moving, Arranging &amp; Furniture Transport
              </h1>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                Stress-free house moving, packing, room arranging, and furniture or container
                transport in Naivasha and across Kenya. Book local shifts or two-way trips
                with a team that handles the heavy work and room setup.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs sm:text-sm font-semibold text-white">
                {HERO_HIGHLIGHTS.map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#FDB913] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto w-full">
              <InquiryForm compact id="hero-quote-form" />
            </div>

      <div className="py-6">
        <NewYear2027Strip quoteHref="#hero-quote-form" fireworks />
      </div>
          </div>
        </section>

        {/* Quick Trust Strip (Single Source for 191 Moves, 3 Years & 10-Person Crew) */}
        <section aria-label="Key Facts" className="border-b border-slate-200 bg-white py-6">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4">
              <p className="text-lg sm:text-xl font-extrabold text-[#1E4976]">{SITE_CONFIG.completedMoves} Moves</p>
              <p className="text-xs text-slate-600 mt-0.5">Local, same-building &amp; long-distance</p>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4">
              <p className="text-lg sm:text-xl font-extrabold text-[#1E4976]">Since {SITE_CONFIG.foundingYear} ({SITE_CONFIG.yearsExperience} Yrs)</p>
              <p className="text-xs text-slate-600 mt-0.5">Operating in Naivasha &amp; Kenya corridors</p>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4">
              <p className="text-lg sm:text-xl font-extrabold text-[#1E4976]">10 Crew Members</p>
              <p className="text-xs text-slate-600 mt-0.5">8 men &amp; 2 women for full care</p>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4">
              <p className="text-lg sm:text-xl font-extrabold text-[#1E4976]">Mon-Sat, 24 Hours</p>
              <p className="text-xs text-slate-600 mt-0.5">Pickups, moving trucks &amp; hydraulic flatbeds</p>
            </div>
          </div>
        </section>

        {/* Services Section with Dedicated Service Landing Page Links */}
        <section id="services=" className="py-12 sm:py-16 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
              What We Do
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#1E4976]">
              Moving, Packing &amp; Transport Services in Naivasha &amp; Kenya
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICE_LANDING_PAGES.map((service) => {
              const Icon = SERVICE_ICONS[service.slug] || Truck;
              return (
                <article
                  key={service.slug}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs flex flex-col"
                >
                  <img
                    src={encodeURI(service.image)}
                    alt={service.title}
                    className="h-44 w-full object-cover"
                  />
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="inline-flex w-fit rounded-xl bg-[#1E4976]/10 p-2 text-[#1E4976]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-3 text-base font-bold text-[#1E4976]">{service.title}</h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {service.shortDescription}
                      </p>
                    </div>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex min-h-[44px] items-center text-sm font-bold text-[#1E4976] underline decoration-[#1E4976]/30 underline-offset-4 hover:text-[#b45309]"
                    >
                      {service.linkLabel}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* What's Included on a Full Move */}
        <section id="whats-included=" className="border-y border-slate-200 bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
                Clear Scope
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E4976]">
                What Is Included on a Full Move
              </h2>
              <ul className="space-y-3 text-sm text-slate-700">
                {INCLUDED_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#b45309] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-3">
              <h3 className="text-base font-extrabold text-[#1E4976]">
                What Is Not Included by Default
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600">
                {NOT_INCLUDED_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="font-bold text-[#b45309]">-</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* How It Works & Why Choose Swift Relocation Movers */}
        <section id="how-it-works=" className="py-12 sm:py-16 mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
              How It Works
            </p>
            <h2 className="text-2xl font-extrabold text-[#1E4976]">
              Book Your Move or Transport in 3 Steps
            </h2>
            <ol className="space-y-4 text-sm text-slate-700">
              {STEPS.map((step) => (
                <li key={step.number} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1E4976] text-xs font-bold text-white">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-900">{step.title}</h3>
                    <p className="mt-0.5 text-slate-600 leading-relaxed">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div id="why-us=" className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
              Local Advantage
            </p>
            <h2 className="text-2xl font-extrabold text-[#1E4976]">
              Why Choose {SITE_CONFIG.businessName}
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {WHY_CHOOSE_US.map((reason) => (
                <li key={reason} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#F7941D] shrink-0 mt-1" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Areas Served (Real Links Only for Built Pages) & Pricing Guidance */}
        <section id="coverage=" className="border-y border-slate-200 bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
                Areas Served
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E4976]">
                Naivasha Estates &amp; Two-Way Kenya Routes
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Explore local moving coverage across Naivasha estates or select a two-way corridor below:
              </p>

              <div className="space-y-3">
                <h3 className="text-sm font-extrabold text-[#1E4976]">Featured Naivasha Estates</h3>
                <div className="flex flex-wrap gap-2">
                  {FEATURED_ESTATE_PAGES.map((estate) => (
                    <Link
                      key={estate.slug}
                      href={`/areas/${estate.slug}`}
                      className="inline-flex min-h-[44px] items-center rounded-xl border border-[#1E4976]/25 bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#1E4976] underline decoration-[#1E4976]/30 underline-offset-4 hover:bg-slate-100"
                    >
                      {estate.name}
                    </Link>
                  ))}
                </div>

                <h3 className="text-sm font-extrabold text-[#1E4976] pt-1">Naivasha Areas Covered</h3>
                <div className="flex flex-wrap gap-1.5">
                  {GENERAL_NAIVASHA_AREAS.map((areaName) => (
                    <span
                      key={areaName}
                      className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {areaName}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-sm font-extrabold text-[#1E4976]">Two-Way Relocation Corridors</h3>
                <div className="flex flex-wrap gap-2">
                  {CORRIDORS.map((route) => (
                    <Link
                      key={route.slug}
                      href={`/${route.slug}`}
                      className="inline-flex min-h-[44px] max-w-full items-center rounded-xl border border-[#1E4976]/25 bg-[#1E4976]/5 px-3.5 py-2 text-xs font-bold text-[#1E4976] underline decoration-[#1E4976]/30 underline-offset-4 hover:bg-[#1E4976]/10"
                    >
                      {route.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div id="pricing=" className="lg:col-span-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
                Pricing Factors
              </p>
              <h2 className="text-xl font-extrabold text-[#1E4976]">
                What Affects Your Moving or Transport Quote
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {PRICING_FACTORS.map((factor) => (
                  <li key={factor} className="flex items-start gap-2">
                    <span className="font-bold text-[#b45309]">-</span>
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center text-sm font-bold text-[#1E4976] underline decoration-[#1E4976]/30 underline-offset-4 hover:text-[#b45309]"
                >
                  Open Detailed Quote
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Photo Gallery & Room Setup Showcase */}
        <section id="our-work=" className="py-12 sm:py-16 mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
              Photo Gallery
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#1E4976]">
              Our Crew, Trucks &amp; Moves in Action
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {GALLERY_PHOTOS.map((photo) => (
              <figure
                key={photo.src}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs"
              >
                <img
                  src={encodeURI(photo.src)}
                  alt={photo.alt}
                  className="h-52 w-full object-cover"
                />
                <figcaption className="px-4 py-3 text-xs font-bold text-slate-800">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="pt-2">
            <MoveSlideshow />
          </div>
        </section>


        {/* FAQ Section */}
        <section id="faq=" className="border-t border-slate-200 bg-slate-50 py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
                Frequently Asked Questions
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#1E4976]">
                Common Questions About Moving &amp; Transport in Naivasha
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {FAQS.map((item) => (
                <div
                  key={item.q}
                  className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2"
                >
                  <h3 className="text-sm sm:text-base font-bold text-[#1E4976]">{item.q}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ReviewsSection />

        {/* Final Call to Action (No Repeated Crew Size / Move Count) */}
        <section className="bg-[#1E4976] text-white py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FDB913]">
                {SITE_CONFIG.hoursLabel} &bull; {SITE_CONFIG.phoneDisplay}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Need Itemized Planning or a Custom Truck &amp; Crew Setup?
              </h2>
              <p className="text-sm text-slate-200">
                Serving Naivasha and two-way routes across Kenya with pickups, moving trucks, and flatbeds with hydraulic lifts for container transport.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#quick-quote"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#B45309] px-5 py-3 text-sm font-bold text-white hover:bg-[#e08212] transition-colors"
              >
                Get a Quote
              </a>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/20 transition-colors"
              >
                Open Detailed Quote
              </Link>
            </div>
          </div>
        </section>
      </main>

      <QuickQuoteDock />
      <SiteFooter />
    </div>
  );
}