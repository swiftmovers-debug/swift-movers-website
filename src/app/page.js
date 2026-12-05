import {
  Truck,
  PackageCheck,
  MapPin,
  Clock,
  PhoneCall,
  MessageCircle,
  CheckCircle2,
  Building2,
  Route
} from "lucide-react";
import Link from "next/link";
import InquiryForm from "@/components/InquiryForm";
import MoveSlideshow from "@/components/MoveSlideshow";

const PHONE_DISPLAY = process.env.NEXT_PUBLIC_PHONE_DISPLAY || "0113 769 913";
const PHONE_TEL = "tel:+254113769913";
const WHATSAPP_LINK =
  "https://wa.me/254113769913?text=" +
  encodeURIComponent("Hello Swift Relocation Movers, I would like a moving quote.");

const SERVICES = [
  {
    title: "Home & Apartment Relocation",
    description:
      "Smooth shifting for bedsitters, 1–4+ bedroom homes, and maisonettes with careful room-by-room placement.",
    image: "/Images/Swift Movers Team Unloading a Truck.jpeg",
    icon: Truck
  },
  {
    title: "Packing, Wrapping & Crating",
    description:
      "Protective wrapping for TVs, glass tables, mattresses, and delicate household items before loading.",
    image: "/Images/Swift Movers Packaging.jpeg",
    icon: PackageCheck
  },
  {
    title: "Office & Commercial Moves",
    description:
      "Organized business relocations with minimal downtime for offices, shops, and commercial premises.",
    image: "/Images/Swift Movers Team Packing Items.jpeg",
    icon: Building2
  },
  {
    title: "Naivasha & Cross-Country Routes",
    description:
      "Rapid local moves across Naivasha estates as well as scheduled long-distance trips across Kenya.",
    image: "/Images/Swift Movers Team Naivasha.jpeg",
    icon: Route
  }
];

const GALLERY_PHOTOS = [
  {
    src: "/Images/Swift Movers Team.jpeg",
    caption: "Uniformed & Vetted Swift Relocation Crew"
  },
  {
    src: "/Images/Swift Movers Team Loading Lorry.jpeg",
    caption: "Organized Loading & Secure Cargo Arrangement"
  },
  {
    src: "/Images/Swift Movers Team Naivasha.jpeg",
    caption: "Protective Wrapping for Furniture & Appliances"
  },
  {
    src: "/Images/Swift Movers Packaging.jpeg",
    caption: "Careful Packing & Inventory Prep"
  }
];

const COVERAGE_AREAS = [
  "Lake View & Milimani",
  "Mirera & Karagita",
  "Upper & Lower Kayole",
  "Maili Mbili & Longonot",
  "Naivasha Town & Moi South Lake",
  "Cross-Country (Nairobi, Nakuru, Eldoret & beyond)"
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-18 flex items-center justify-between gap-3">
          <a href="#" className="flex items-center gap-3">
            <img
              src="/Images/Swift Movers Logo.jpeg"
              alt="Swift Relocation Movers Logo"
              className="h-11 w-11 rounded-full object-cover border border-slate-200 shadow-2xs"
            />
            <div>
              <span className="block text-sm sm:text-base font-extrabold tracking-tight text-[#1E4976]">
                Swift Relocation Movers
              </span>
              <span className="block text-[11px] font-semibold text-[#F7941D]">
                Home &amp; Office Relocation Specialists
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <a href="#services" className="hover:text-[#1E4976] transition-colors">
              Moving Services
            </a>
            <a href="#our-work" className="hover:text-[#1E4976] transition-colors">
              Our Crew
            </a>
            <a href="#how-it-works" className="hover:text-[#1E4976] transition-colors">
              How It Works
            </a>
            <a href="#coverage" className="hover:text-[#1E4976] transition-colors">
              Coverage
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={PHONE_TEL}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[#1E4976]/25 bg-[#1E4976]/5 px-3.5 py-2 text-xs sm:text-sm font-bold text-[#1E4976] hover:bg-[#1E4976]/10 transition-colors"
            >
              <PhoneCall className="h-3.5 w-3.5 text-[#F7941D]" />
              {PHONE_DISPLAY}
            </a>
            <a
              href="#hero-quote-form"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#F7941D] px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#e08212] transition-colors shadow-2xs"
            >
              Get Free Quote
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Viewport-Only Hero: Clear Center & Trucks, Two-Step Form Docked at Bottom */}
        <section className="relative overflow-hidden bg-[#163759] text-white h-[calc(100svh-4.5rem)] min-h-[540px] max-h-[820px] flex flex-col justify-between py-4 sm:py-6">
          <img
            src="/Images/Swift Movers Hero Image.jpg"
            alt="Swift Relocation Movers trucks and relocation crew"
            className="absolute inset-0 h-full w-full object-cover object-[58%_center]"
          />

          <div
            className="absolute inset-0 bg-gradient-to-b from-[#122d49]/45 via-transparent to-[#122d49]/72"
            aria-hidden="true"
          />

          {/* Top Compact Hero Headline Bar */}
          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FDB913]/50 bg-[#122d49]/75 backdrop-blur-xs px-3 py-0.5 text-[11px] font-semibold text-[#FDB913]">
                <MapPin className="h-3 w-3" />
                Naivasha &amp; Nationwide Relocation
              </div>
              <h1 className="mt-1 text-lg sm:text-3xl font-extrabold tracking-tight text-white drop-shadow-md">
                Reliable Relocation Across Naivasha &amp; Kenya
              </h1>
            </div>

            <div className="hidden md:flex items-center gap-3 text-xs font-semibold text-white drop-shadow-xs">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#122d49]/80 backdrop-blur-xs px-3 py-1.5 text-[#FDB913] hover:bg-[#122d49]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp {PHONE_DISPLAY}
              </a>
              <span className="inline-flex items-center gap-1 rounded-xl bg-[#122d49]/70 backdrop-blur-xs px-3 py-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#FDB913]" />
                Careful Wrapping
              </span>
              <span className="inline-flex items-center gap-1 rounded-xl bg-[#122d49]/70 backdrop-blur-xs px-3 py-1.5">
                <Clock className="h-3.5 w-3.5 text-[#FDB913]" />
                On-Time Crew
              </span>
            </div>
          </div>

          {/* Bottom Docked Two-Step Quote Bar */}
          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
            <InquiryForm compact id="hero-quote-form" />
          </div>
        </section>

        {/* Moving Services */}
        <section id="services" className="py-14 sm:py-18 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F7941D]">
              Relocation Services
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#1E4976]">
              Dedicated Moving &amp; Packing Solutions
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs flex flex-col"
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-44 w-full object-cover"
                  />
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="inline-flex w-fit rounded-xl bg-[#1E4976]/10 p-2 text-[#1E4976]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-3 text-base font-bold text-[#1E4976]">{service.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Crew in Action Gallery */}
        <section id="our-work" className="border-t border-slate-200 bg-slate-100/70 py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#F7941D]">
                  Our Team in Action
                </p>
                <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#1E4976]">
                  Packed, Wrapped &amp; Loaded With Care
                </h2>
              </div>
              <a
                href="#detailed-quote"
                className="text-sm font-bold text-[#1E4976] hover:text-[#F7941D] transition-colors"
              >
                Open itemized moving checklist →
              </a>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {GALLERY_PHOTOS.map((photo) => (
                <div
                  key={photo.src}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs"
                >
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="h-52 w-full object-cover"
                  />
                  <p className="px-4 py-3 text-xs font-semibold text-slate-700">{photo.caption}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works & Coverage */}
        <section id="how-it-works" className="border-y border-slate-200 bg-white py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F7941D]">
                Simple Process
              </p>
              <h2 className="text-2xl font-extrabold text-[#1E4976]">How Moving With Us Works</h2>
              <ol className="space-y-4 text-sm text-slate-700">
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1E4976] text-xs font-bold text-white">
                    1
                  </span>
                  <div>
                    <p className="font-bold text-slate-900">Share Your Move Details</p>
                    <p className="text-slate-600">
                      Choose your house type, pickup/drop-off floors, and optional key items to get an instant reference code.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1E4976] text-xs font-bold text-white">
                    2
                  </span>
                  <div>
                    <p className="font-bold text-slate-900">Confirm Your Relocation Quote</p>
                    <p className="text-slate-600">
                      We confirm truck size, crew count, and schedule via phone or WhatsApp ({PHONE_DISPLAY}).
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F7941D] text-xs font-bold text-white">
                    3
                  </span>
                  <div>
                    <p className="font-bold text-slate-900">Safe Transport &amp; Placement</p>
                    <p className="text-slate-600">
                      Our uniformed crew wraps, loads, transports, and places your items at your new home or office.
                    </p>
                  </div>
                </li>
              </ol>
            </div>

            <div id="coverage" className="lg:col-span-6 rounded-2xl border border-[#1E4976]/15 bg-slate-50 p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F7941D]">
                Service Areas
              </p>
              <h3 className="mt-1 text-xl font-extrabold text-[#1E4976]">
                Local Naivasha &amp; Cross-Country Routes
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Fast dispatch across Naivasha estates and scheduled long-distance relocations countrywide:
              </p>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-800">
                {COVERAGE_AREAS.map((area) => (
                  <li key={area} className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#F7941D] shrink-0" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-slate-600">
                  Need same-day or weekend moving?
                </span>
                <a
                  href={PHONE_TEL}
                  className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#1E4976] hover:text-[#F7941D]"
                >
                  <PhoneCall className="h-4 w-4 text-[#F7941D]" />
                  Call / WhatsApp {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Paired Slideshow (Left) + Guided Detailed Quote Form (Right) */}
        <section className="py-14 sm:py-18 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            <div className="lg:col-span-5">
              <MoveSlideshow />
            </div>
            <div className="lg:col-span-7">
              <InquiryForm id="detailed-quote" />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1E4976] text-white py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/Images/Swift Movers Logo.jpeg"
              alt="Swift Relocation Movers Logo"
              className="h-10 w-10 rounded-full object-cover border border-white/20"
            />
            <div>
              <p className="text-sm font-extrabold">Swift Relocation Movers</p>
              <p className="text-xs text-slate-300">
                Naivasha, Nakuru County, Kenya • Home &amp; Office Relocation
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
            <a href={PHONE_TEL} className="text-[#FDB913] hover:underline">
              Call / WhatsApp: {PHONE_DISPLAY}
            </a>
            <span className="text-slate-300">
              © {new Date().getFullYear()} Swift Relocation Movers
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}


