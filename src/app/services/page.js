import Link from "next/link";
import {
  ShieldCheck,
  Package,
  PackageOpen,
  ArrowUpFromLine,
  ArrowDownToLine,
  Truck,
  Sparkles,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import HeroWithFloatingQuote from "@/components/HeroWithFloatingQuote";
import InquiryForm from "@/components/InquiryForm";
import { SERVICE_LANDING_PAGES } from "@/lib/routesData";

export const metadata = {
  title: "Moving Services | To & From Naivasha | Anywhere in Kenya | Swift Relocation Movers",
  description:
    "Swift Relocation Movers services to and from Naivasha and across Kenya: wrapping, packing, loading, transport, unloading, unpacking, and room arranging including curtain fitting, kitchen setup, spreading beds, and closet arrangement."
};

const OPERATIONAL_PHOTOS = [
  {
    src: "/Images/Swift Movers Packaging.webp",
    alt: "Swift Relocation Movers protective wrapping and packaging materials",
    caption: "Protective Wrapping",
    detail: "Fragile screens, glass tables, and upholstery shielded before lifting."
  },
  {
    src: "/Images/Swift Movers Team Packing Items.webp",
    alt: "Swift Relocation Movers crew packing household items systematically",
    caption: "Systematic Room Packing",
    detail: "Kitchenware, clothes, and essentials sorted and boxed by room."
  },
  {
    src: "/Images/Swift Movers Team Loading Lorry.webp",
    alt: "Swift Relocation Movers team loading a relocation lorry carefully",
    caption: "Balanced Truck Loading",
    detail: "Heavy appliances and boxed items stacked securely for highway transit."
  }
];

const CORE_STAGES = [
  {
    title: "Wrapping",
    icon: ShieldCheck,
    summary:
      "We protect fragile and high-value household or office pieces before they leave the room so glass, screens, edges, and upholstery stay guarded in transit.",
    details: [
      "TVs, mirrors, and glass dining or coffee tables wrapped carefully",
      "Sofas, armchairs, and mattresses protected against dust and scuffs",
      "Corner and surface care for polished wood and appliances"
    ]
  },
  {
    title: "Packing",
    icon: Package,
    summary:
      "Systematic packing of loose household items, kitchenware, books, and office gear so cartons stack cleanly and unpack in logical room order.",
    details: [
      "Room-aware boxing for bedrooms, living areas, and home or office workspaces",
      "Fragile items separated and cushioned inside cartons",
      "Ready for organized loading onto the truck"
    ]
  },
  {
    title: "Loading",
    icon: ArrowUpFromLine,
    summary:
      "Our crew carries items safely from ground compounds, stairs, or lifts and loads the truck in a balanced, space-smart sequence.",
    details: [
      "Heavy appliances and furniture anchored securely",
      "Careful navigation through doorways, corridors, and stairwells",
      "Weight distribution planned for steady highway handling"
    ]
  },
  {
    title: "Two-Way Transport",
    icon: Truck,
    summary:
      "Scheduled moves within Naivasha estates, from Naivasha to any town in Kenya, and from anywhere in Kenya (Nairobi, Nakuru, Mombasa, Eldoret, Kisumu & beyond) into Naivasha.",
    details: [
      "Inbound relocations from any county or town directly into Naivasha",
      "Outbound relocations from Naivasha to Nairobi, Nakuru, Ruiru, Kiambu & nationwide",
      "Direct door-to-door schedule updates aligned with your moving day"
    ]
  },
  {
    title: "Unloading",
    icon: ArrowDownToLine,
    summary:
      "Disciplined unloading at your new property so heavy and delicate pieces move off the truck safely without rushing or bumping walls.",
    details: [
      "Careful handling down steps, ramps, or into building lifts",
      "Sorted placement toward the right rooms from the start",
      "Clean staging before unpacking and room arrangement"
    ]
  },
  {
    title: "Unpacking",
    icon: PackageOpen,
    summary:
      "We unbox and unwrap your packed items at the destination so you are not left surrounded by unopened cartons on moving day.",
    details: [
      "Unwrapping protected furniture and appliances",
      "Opening packed boxes by room category",
      "Clearing outer packaging clutter cleanly"
    ]
  }
];

const ARRANGING_PILLARS = [
  {
    title: "Curtain Fitting",
    desc: "Hanging curtains and window dressings where requested so rooms feel private and finished right away."
  },
  {
    title: "Kitchen Arrangement",
    desc: "Placing cookers, fridges, microwaves, cookware, and pantry items in practical, easy-to-use spots."
  },
  {
    title: "Spreading Beds",
    desc: "Setting up beds, positioning mattresses, and spreading sheets and bedding so bedrooms are ready to rest in."
  },
  {
    title: "Arranging Closets",
    desc: "Organizing wardrobes, shelves, and drawers so clothes and daily essentials are neat and accessible."
  }
];

export default function ServicesPage() {
  const servicesJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Two-Way Relocation, Packing & Room Arrangement Services (To & From Naivasha)",
    serviceType:
      "Wrapping, Packing, Loading, Transport, Unloading, Unpacking & Room Arranging",
    provider: {
      "@type": "MovingCompany",
      name: "Swift Relocation Movers",
      telephone: "+254113769913",
      url: "https://swiftmovers.co.ke"
    },
    areaServed: "Naivasha and All Counties in Kenya"
  };

  const servicesFaqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Do you move people from other towns in Kenya into Naivasha?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. We handle moves both ways - to Naivasha from anywhere in Kenya (including Nairobi, Nakuru, Mombasa, Eldoret, Kisumu, and surrounding towns) into Naivasha, as well as from Naivasha to any destination nationwide."
        }
      },
      {
        "@type": "Question",
        name: "What does room arranging include after moving?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Where requested, room arranging covers curtain fitting, kitchen arrangement, spreading beds, and closet arrangement so your home is settled faster."
        }
      }
    ]
  };

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesFaqJsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader quoteHref="#services-quote-form" />

      <main className="flex-1">
        <HeroWithFloatingQuote
          badgeText="To & From Naivasha | Anywhere in Kenya"
          title="Wrapping, Packing, Transport & Full Room Arranging"
          subtitle="Moving within Naivasha, from Naivasha to any town in Kenya, or relocating from anywhere in the country into Naivasha | we handle wrapping, packing, loading, transport, unloading, unpacking, and full room setup."
          heroImage="/Images/Swift Movers Packaging.webp"
          heroAlt="Swift Relocation Movers packing and protecting household goods"
          fullFormAnchor="#services-quote-form"
        />

        <section className="py-10 sm:py-12 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#B45309]">
                Our Crew In Action
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#1E4976]">
                How We Handle Your Belongings on Moving Day
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md">
              Real protection and disciplined loading on local Naivasha moves and long-distance trips into or out of Naivasha.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {OPERATIONAL_PHOTOS.map((photo) => (
              <figure
                key={photo.caption}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs flex flex-col"
              >
                <div className="relative h-56 w-full bg-slate-100 overflow-hidden">
                  <img
                    src={encodeURI(photo.src)}
                    alt={photo.alt}
                    className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <figcaption className="p-4">
                  <h3 className="text-base font-extrabold text-[#1E4976]">{photo.caption}</h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {photo.detail}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="py-10 sm:py-12 mx-auto max-w-6xl px-4 sm:px-6 border-t border-slate-200/80">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
            Core Moving Stages
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CORE_STAGES.map((stage) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs flex flex-col justify-between"
                >
                  <div>
                    <div className="inline-flex rounded-xl bg-[#1E4976]/10 p-2.5 text-[#1E4976]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-3 text-lg font-extrabold text-[#1E4976]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {stage.summary}
                    </p>
                    <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-700">
                      {stage.details.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-[#F7941D] shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-100/70 py-12 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F7941D]">
              <Sparkles className="h-4 w-4" />
              Move-In Finishing Touch
            </div>
            <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#1E4976]">
              Arranging Your New Home: Curtains, Kitchen, Beds &amp; Closets
            </h2>
            <p className="mt-2 text-sm text-slate-600 max-w-3xl">
              Whether you are moving into a new home in Naivasha or settling in another town, our crew helps arrange your space so your first night feels livable.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ARRANGING_PILLARS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
                >
                  <h3 className="text-base font-bold text-[#1E4976]">{item.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-xs font-bold">
              <Link
                href="/naivasha-to-nairobi-movers"
                className="inline-flex items-center gap-1 text-[#1E4976] hover:text-[#F7941D]"
              >
                Naivasha to Nairobi <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/naivasha-to-nakuru-movers"
                className="inline-flex items-center gap-1 text-[#1E4976] hover:text-[#F7941D]"
              >
                Naivasha to Nakuru <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/naivasha-to-ruiru-movers"
                className="inline-flex items-center gap-1 text-[#1E4976] hover:text-[#F7941D]"
              >
                Naivasha to Ruiru <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/naivasha-to-kiambu-movers"
                className="inline-flex items-center gap-1 text-[#1E4976] hover:text-[#F7941D]"
              >
                Naivasha to Kiambu <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-12 mx-auto max-w-6xl px-4 sm:px-6 border-b border-slate-200/80">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
            Dedicated Moving &amp; Transport Service Pages
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 max-w-3xl">
            Explore focused pages for full house moving, same-building shifts, furniture &amp; shop furniture transport, packing &amp; wrapping, office relocation, and container &amp; hydraulic flatbed transport.
          </p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICE_LANDING_PAGES.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs hover:border-[#1E4976] transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <h3 className="text-base font-extrabold text-[#1E4976]">{item.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">{item.shortDescription}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#B45309]">
                  <span>View service</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="py-12 sm:py-14 mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#B45309]">
              Tailored Estimate
            </p>
            <h2 className="text-2xl font-extrabold text-[#1E4976]">
              Moving To or From Naivasha? Tell Us Your Details
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Enter your pickup town or estate, drop-off location, and notes on wrapping, packing, unloading, curtain fitting, kitchen arrangement, bed spreading, or closet setup—then send straight to WhatsApp with photos or video if helpful.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="mt-auto w-full">
              <InquiryForm id="services-quote-form" initialMoveCategory="cross_country" />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}