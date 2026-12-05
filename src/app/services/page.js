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

export const metadata = {
  title: "Moving Services | Wrapping, Packing, Transport & Room Setup — Swift Movers",
  description:
    "Swift Relocation Movers services in Naivasha and across Kenya: wrapping, packing, loading, transport, unloading, unpacking, and room arranging including curtain fitting, kitchen setup, spreading beds, and closet arrangement."
};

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
    title: "Transport",
    icon: Truck,
    summary:
      "Scheduled local relocation across Naivasha estates and highway transport along major corridors including Nairobi, Nakuru, Ruiru, Kiambu, and across Kenya.",
    details: [
      "Direct coordination from pickup estate to destination address",
      "Dedicated route planning for inter-town and cross-country moves",
      "Schedule updates aligned with your moving day"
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
    name: "Full Relocation, Packing & Room Arrangement Services",
    serviceType:
      "Wrapping, Packing, Loading, Transport, Unloading, Unpacking & Room Arranging",
    provider: {
      "@type": "MovingCompany",
      name: "Swift Relocation Movers",
      telephone: "+254113769913",
      url: "https://swiftmovers.co.ke"
    },
    areaServed: "Naivasha and Kenya"
  };

  const servicesFaqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What does room arranging include after moving?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Where requested, room arranging covers curtain fitting, kitchen arrangement, spreading beds, and closet arrangement so your home is settled faster."
        }
      },
      {
        "@type": "Question",
        name: "Can I request specific stages like wrapping, packing, or unloading?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. You can book full relocation or specify wrapping, packing, loading, transport, unloading, unpacking, and room setup when requesting your quote."
        }
      }
    ]
  };

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesFaqJsonLd) }}
      />
      <SiteHeader quoteHref="#services-quote-form" />

      <main className="flex-1">
        <HeroWithFloatingQuote
          badgeText="End-to-End Relocation Workflow"
          title="Wrapping, Packing, Transport & Full Room Arranging"
          subtitle="From protective wrapping and packing to loading, transport, unloading, unpacking, and room setup—including curtain fitting, kitchen arrangement, spreading beds, and closet arrangement."
          heroImage="/Images/Swift Movers Packaging.jpeg"
          heroAlt="Swift Relocation Movers packing and protecting household goods"
          initialPickup="Naivasha"
          fullFormAnchor="#services-quote-form"
        />

        <section className="py-12 sm:py-14 mx-auto max-w-6xl px-4 sm:px-6">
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
              Moving should not end at leaving boxes by the door. Where requested, our crew helps settle your space so your first night in the new home feels livable.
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

        <section className="py-12 sm:py-14 mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F7941D]">
              Tailored Estimate
            </p>
            <h2 className="text-2xl font-extrabold text-[#1E4976]">
              Tell Us Which Stages You Need
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Include notes on wrapping, packing, unloading, curtain fitting, kitchen arrangement, bed spreading, or closet setup—then send straight to WhatsApp with photos or video if helpful.
            </p>
          </div>
          <div className="lg:col-span-7">
            <InquiryForm id="services-quote-form" initialPickup="Naivasha" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}