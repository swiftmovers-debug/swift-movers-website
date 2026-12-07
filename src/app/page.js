import {
  Truck,
  PackageCheck,
  MapPin,
  Clock,
  PhoneCall,
  MessageCircle,
  CheckCircle2,
  Building2,
  Sofa,
  Home,
  ShieldCheck,
  ExternalLink
} from "lucide-react";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import InquiryForm from "@/components/InquiryForm";
import MoveSlideshow from "@/components/MoveSlideshow";

const PHONE_DISPLAY = process.env.NEXT_PUBLIC_PHONE_DISPLAY || "0113 769 913";
const PHONE_TEL = "tel:+254113769913";
const WHATSAPP_LINK =
  "https://wa.me/254113769913?text=" +
  encodeURIComponent(
    "Hello Swift Relocation Movers (swiftmovers.co.ke), I would like a quote for moving or transport."
  );

const TRUST_POINTS = [
  "10-Person Crew (8 Men, 2 Women)",
  "Careful Wrapping & Handling",
  "Mon–Sat 24/7 Dispatch",
  "113 Completed Moves"
];

const SERVICES = [
  {
    title: "Full House Moving",
    description:
      "Packing, disassembly, careful wrapping, loading, transport, offloading, assembly, and room arranging for bedsitters, apartments, and family homes.",
    href: "/services",
    image: "/Images/Swift Movers Team Unloading a Truck.jpeg",
    icon: Truck
  },
  {
    title: "Same-Building & Apartment Moves",
    description:
      "Fast, organized shifts within the same apartment block, court, or compound with stair and floor care from door to door.",
    href: "/services",
    image: "/Images/Swift Movers Team Naivasha.jpeg",
    icon: Home
  },
  {
    title: "Furniture & New Shop Furniture Transport",
    description:
      "Safe transport for existing household furniture plus newly bought sofas (such as 7-seaters), dining sets, coffee tables, and appliances from shops.",
    href: "/services",
    image: "/Images/Swift Movers Team Loading Lorry.jpeg",
    icon: Sofa
  },
  {
    title: "Packing & Wrapping Only",
    description:
      "Dedicated protective wrapping and packing for fragile items, TVs, glass, and household goods ahead of courier, storage, or personal transport.",
    href: "/services",
    image: "/Images/Swift Movers Packaging.jpeg",
    icon: PackageCheck
  },
  {
    title: "Office & Commercial Relocation",
    description:
      "Structured moves for offices, shops, and business premises across Naivasha and Kenya-wide corridors with minimal downtime.",
    href: "/services",
    image: "/Images/Swift Movers Team Packing Items.jpeg",
    icon: Building2
  },
  {
    title: "Transport Solutions (Pickups, Flatbeds & Hydraulic)",
    description:
      "Access to pickups, flatbeds, and hydraulic trucks for container haulage and point-to-point goods or equipment transport.",
    href: "/services",
    image: "/Images/Swift Movers Truck.jpeg",
    icon: ShieldCheck
  }
];

const INCLUDED_ITEMS = [
  "Protective wrapping materials for furniture, appliances, and delicate items",
  "Furniture disassembly and reassembly where required",
  "Careful loading, transit securing, and offloading",
  "Room placement and setup—including bed arrangement, curtain fitting, and kitchen/closet organization"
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
      "Enter your name, phone/WhatsApp, move or transport type, and pickup/drop-off points in the quote form—we respond promptly by phone or WhatsApp."
  },
  {
    number: "2",
    title: "Confirm Quote & Truck Type",
    description:
      "We confirm the right vehicle (pickup, moving truck/lorry, flatbed, or hydraulic container truck), crew allocation, and timing via 0113 769 913."
  },
  {
    number: "3",
    title: "Move Day & Room Setup",
    description:
      "Our 10-person crew (8 men, 2 women) wraps, loads, hauls, offloads, and sets up rooms carefully."
  }
];

const WHY_CHOOSE_US = [
  "Based in Naivasha since 2023 with 3 years of hands-on experience and 113 completed moves",
  "10-person uniformed crew (8 men, 2 women) supporting heavy lifting as well as organized kitchen, linen, and room arrangement",
  "Two-way coverage across Naivasha estates, from Naivasha to other towns, and from anywhere in Kenya into Naivasha",
  "Flexible fleet access: pickups, moving trucks, flatbeds, and hydraulic trucks for container haulage",
  "24/7 availability Monday to Saturday, including same-day and weekend moves when trucks and crew are open",
  "Strictly careful handling with a clear damage review and settlement process"
];

const NAIVASHA_ESTATES = [
  { name: "Lake View", href: "/#coverage" },
  { name: "Milimani", href: "/#coverage" },
  { name: "Mirera", href: "/#coverage" },
  { name: "Karagita", href: "/#coverage" },
  { name: "Kayole", href: "/#coverage" },
  { name: "Maili Mbili", href: "/#coverage" },
  { name: "Longonot", href: "/#coverage" },
  { name: "Naivasha Town", href: "/#coverage" },
  { name: "Moi South Lake", href: "/#coverage" }
];

const CORRIDOR_ROUTES = [
  { name: "Naivasha ↔ Nairobi", href: "/naivasha-to-nairobi-movers" },
  { name: "Naivasha ↔ Nakuru", href: "/naivasha-to-nakuru-movers" },
  { name: "Naivasha ↔ Ruiru", href: "/naivasha-to-ruiru-movers" },
  { name: "Naivasha ↔ Kiambu", href: "/naivasha-to-kiambu-movers" }
];

const GALLERY_PHOTOS = [
  {
    src: "/Images/Swift Movers Team.jpeg",
    alt: "Swift Relocation Movers 10-person crew in Naivasha",
    caption: "Uniformed Crew: 8 Men & 2 Women"
  },
  {
    src: "/Images/Swift Movers Team Loading Lorry.jpeg",
    alt: "Crew loading wrapped household items into a moving truck",
    caption: "Careful Loading & Cargo Securing"
  },
  {
    src: "/Images/Swift Movers Truck.jpeg",
    alt: "Swift Relocation Movers truck ready for Naivasha and highway trips",
    caption: "Naivasha & Two-Way Highway Fleet"
  },
  {
    src: "/Images/Swift Movers Team Uniform 1.jpeg",
    alt: "Swift Relocation Movers team members ready for relocation dispatch",
    caption: "Hands-On Packing & Room Placement"
  },
  {
    src: "/Images/Swift Movers Packaging.jpeg",
    alt: "Protective wrapping applied to household items before moving",
    caption: "Protective Wrapping Before Transit"
  },
  {
    src: "/Images/Swift Movers Team Unloading a Truck.jpeg",
    alt: "Movers offloading and placing household items at destination",
    caption: "Offloading & Placement at Destination"
  }
];

const PRICING_FACTORS = [
  "Home, office, or cargo size (from single furniture items or bedsitters to multi-bedroom houses and commercial loads)",
  "Pickup and drop-off floor levels, stairs, or lift/compound access",
  "Distance within Naivasha or two-way travel across Kenya",
  "Whether you need packing/wrapping materials, disassembly/assembly, or transport only",
  "Truck type required (pickup, moving truck, flatbed, or hydraulic truck for container haulage) and crew size"
];

const FAQS = [
  {
    q: "How much does it cost to move house in Naivasha?",
    a: "Pricing depends on home size, floor/stair access, distance within Naivasha, wrapping/packing needs, and required truck and crew size. Request a free quote or call/WhatsApp 0113 769 913 with your details for a direct quote."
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
    a: "Yes. We transport newly purchased furniture—such as 7-seater sofas, dining sets, coffee tables, beds, and appliances—from shops to your home or across town with protective wrapping."
  },
  {
    q: "Do you move within the same building?",
    a: "Yes. We handle same-building and same-apartment moves in Naivasha and along our routes, with careful wrapping and floor-to-floor handling."
  },
  {
    q: "Do you move outside Naivasha, and where?",
    a: "Yes. We operate two-way moves between Naivasha and towns across Kenya—including Nairobi, Nakuru, Ruiru, and Kiambu—as well as into Naivasha from other parts of Kenya."
  },
  {
    q: "How far in advance should I book?",
    a: "Booking a few days ahead is ideal for scheduled house or office moves, though we operate 24/7 Monday to Saturday and can accommodate same-day or short-notice requests when trucks and crew are available."
  },
  {
    q: "Are my items covered if something is damaged?",
    a: "We practice strictly careful handling across all 113 moves completed since 2023 and have a structured damage review and settlement process if an issue occurs during our handling."
  },
  {
    q: "What payment methods do you accept?",
    a: "Confirm payment options directly with our team when booking your quote via 0113 769 913 or WhatsApp so everything is clear before move day."
  }
];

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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <SiteHeader quoteHref="#hero-quote-form" />

      <main className="flex-1">
        {/* Hero with Single Homepage Quote Form */}
        <section
          id="hero-quote-form"
          className="relative overflow-hidden bg-[#163759] text-white py-6 sm:py-10"
        >
          <img
            src={encodeURI("/Images/Swift Movers Hero Image.jpg")}
            alt="Swift Relocation Movers trucks and crew serving Naivasha and Kenya"
            className="absolute inset-0 h-full w-full object-cover object-[58%_center]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#122d49]/75 via-[#122d49]/65 to-[#122d49]/85"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 space-y-6">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FDB913]/50 bg-[#122d49]/80 px-3 py-1 text-xs font-semibold text-[#FDB913]">
                <MapPin className="h-3.5 w-3.5" />
                Naivasha • Two-Way Moves To &amp; From Naivasha &amp; Across Kenya
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                House Movers in Naivasha: Packing, Moving &amp; Furniture Transport
              </h1>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                Reliable house moving, same-building apartment shifts, shop furniture delivery,
                packing and wrapping, and pickup/flatbed/hydraulic container transport—to and from
                Naivasha and across Kenya.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs sm:text-sm font-semibold text-white">
                {TRUST_POINTS.map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#FDB913] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#hero-quote-form"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#F7941D] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#e08212] transition-colors"
                >
                  Get Free Quote
                </a>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#15803D] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp {PHONE_DISPLAY}
                </a>
              </div>
            </div>

            <InquiryForm compact id="homepage-quote-form" />
          </div>
        </section>

        {/* Quick Trust Strip */}
        <section aria-label="Key Facts" className="border-b border-slate-200 bg-white py-5">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-4 text-center sm:text-left">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5">
              <p className="text-lg sm:text-xl font-extrabold text-[#1E4976]">113 Moves</p>
              <p className="text-xs text-slate-600">Local, same-building &amp; long-distance</p>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5">
              <p className="text-lg sm:text-xl font-extrabold text-[#1E4976]">Since 2023 (3 Yrs)</p>
              <p className="text-xs text-slate-600">Operating in Naivasha &amp; Kenya corridors</p>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5">
              <p className="text-lg sm:text-xl font-extrabold text-[#1E4976]">10 Crew Members</p>
              <p className="text-xs text-slate-600">8 men &amp; 2 women for full care</p>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5">
              <p className="text-lg sm:text-xl font-extrabold text-[#1E4976]">Mon–Sat • 24/7</p>
              <p className="text-xs text-slate-600">Pickups, flatbeds &amp; hydraulic haulage</p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-12 sm:py-16 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
              What We Do
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#1E4976]">
              Moving, Packing &amp; Transport Services in Naivasha &amp; Kenya
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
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
                        {service.description}
                      </p>
                    </div>
                    <Link
                      href={service.href}
                      className="inline-flex min-h-[44px] items-center text-sm font-bold text-[#1E4976] hover:text-[#b45309]"
                    >
                      Learn more →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* What's Included on a Full Move */}
        <section id="whats-included" className="border-y border-slate-200 bg-white py-12 sm:py-16">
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
                    <span className="font-bold text-[#b45309]">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* How It Works & Why Choose Swift Relocation Movers */}
        <section id="how-it-works" className="py-12 sm:py-16 mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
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

          <div id="why-us" className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
              Local Advantage
            </p>
            <h2 className="text-2xl font-extrabold text-[#1E4976]">
              Why Choose Swift Relocation Movers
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

        {/* Areas Served & Pricing Guidance */}
        <section id="coverage" className="border-y border-slate-200 bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
                Areas Served
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E4976]">
                Naivasha Estates &amp; Two-Way Kenya Routes
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                We operate across Naivasha estates and two-way routes between Naivasha and towns across Kenya:
              </p>

              <div>
                <h3 className="text-sm font-extrabold text-[#1E4976]">Naivasha Estates &amp; Areas</h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {NAIVASHA_ESTATES.map((estate) => (
                    <Link
                      key={estate.name}
                      href={estate.href}
                      className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#1E4976] hover:bg-slate-100"
                    >
                      {estate.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-extrabold text-[#1E4976]">Key Two-Way Corridors</h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {CORRIDOR_ROUTES.map((route) => (
                    <Link
                      key={route.href}
                      href={route.href}
                      className="inline-flex min-h-[44px] items-center rounded-xl border border-[#1E4976]/20 bg-[#1E4976]/5 px-3.5 py-2 text-xs font-bold text-[#1E4976] hover:bg-[#1E4976]/10"
                    >
                      {route.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div id="pricing" className="lg:col-span-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
                Pricing Factors
              </p>
              <h2 className="text-xl font-extrabold text-[#1E4976]">
                What Affects Your Moving or Transport Quote
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {PRICING_FACTORS.map((factor) => (
                  <li key={factor} className="flex items-start gap-2">
                    <span className="font-bold text-[#b45309]">•</span>
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/services"
                  className="inline-flex min-h-[44px] items-center text-sm font-bold text-[#1E4976] hover:text-[#b45309]"
                >
                  View service details &amp; request quote →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Photo Gallery & Room Setup Showcase */}
        <section id="our-work" className="py-12 sm:py-16 mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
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

        {/* Google Business Profile Reviews Link */}
        <section aria-label="Customer Reviews" className="border-t border-slate-200 bg-white py-10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
                Verified Customer Feedback
              </p>
              <h2 className="text-xl font-extrabold text-[#1E4976]">
                Read Customer Reviews on Our Google Business Profile
              </h2>
              <p className="text-sm text-slate-600">
                Check real feedback from customers who moved or transported items with Swift Relocation Movers.
              </p>
            </div>
            <a
              href="https://www.google.com/search?q=Swift+Relocation+Movers+Naivasha"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#1E4976]/25 bg-[#1E4976]/5 px-4 py-2.5 text-sm font-bold text-[#1E4976] hover:bg-[#1E4976]/10 whitespace-nowrap"
            >
              <span>View Google Reviews</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="border-t border-slate-200 bg-slate-50 py-12 sm:py-16">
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

        {/* Final Call to Action */}
        <section className="bg-[#1E4976] text-white py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FDB913]">
                Ready When You Are • Mon–Sat 24/7
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Book Your Move, Furniture Delivery, or Truck Transport Today
              </h2>
              <p className="text-sm text-slate-200">
                Serving Naivasha and two-way routes across Kenya with a 10-person crew (8 men, 2 women) and pickups, flatbeds, and hydraulic container trucks.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PHONE_TEL}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#1E4976] hover:bg-slate-100"
              >
                <PhoneCall className="h-4 w-4 text-[#b45309]" />
                Call {PHONE_DISPLAY}
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Quote
              </a>
              <a
                href="#hero-quote-form"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#F7941D] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#e08212]"
              >
                Get Free Quote
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      {/* Mobile Sticky Call & WhatsApp Bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur px-3 py-2 grid grid-cols-2 gap-2 shadow-lg">
        <a
          href={PHONE_TEL}
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#1E4976]/25 bg-[#1E4976]/5 px-3 py-2 text-xs font-bold text-[#1E4976]"
        >
          <PhoneCall className="h-4 w-4 text-[#b45309]" />
          Call {PHONE_DISPLAY}
        </a>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] px-3 py-2 text-xs font-bold text-white"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}