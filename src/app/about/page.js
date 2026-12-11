import Link from "next/link";
import { MapPin, Truck, ShieldCheck, ArrowRight } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import HeroWithFloatingQuote from "@/components/HeroWithFloatingQuote";
import InquiryForm from "@/components/InquiryForm";

export const metadata = {
  title: { absolute: "About Us ? Naivasha & Kenya Movers | Swift Movers" },
  description:
    'Learn about Swift Relocation Movers based in Naivasha, Nakuru County providing structured home, apartment, and office relocation within Naivasha, from Naivasha nationwide, and from anywhere in Kenya into Naivasha.'
};

const TEAM_FLEET_PHOTOS = [
  {
    src: "/Images/Swift Movers Team Naivasha.webp",
    alt: "Swift Relocation Movers crew based in Naivasha",
    caption: "Naivasha-Based Dispatch Crew",
    detail: "Experienced movers familiar with Naivasha estates, compounds, and access routes."
  },
  {
    src: "/Images/Swift Movers Team.webp",
    alt: "Swift Relocation Movers uniformed moving specialists",
    caption: "Trained & Uniformed Specialists",
    detail: "Disciplined handling for fragile glassware, electronics, appliances, and furniture."
  },
  {
    src: "/Images/Swift Movers Truck.webp",
    alt: "Swift Relocation Movers highway relocation truck",
    caption: "Dedicated Relocation Fleet",
    detail: "Ready for local Naivasha moves and two-way highway corridors across Kenya."
  }
];

const CORRIDOR_LINKS = [
  { href: '/naivasha-to-nairobi-movers', label: "Naivasha to Nairobi Movers" },
  { href: '/naivasha-to-nakuru-movers', label: "Naivasha to Nakuru Movers" },
  { href: '/naivasha-to-ruiru-movers', label: "Naivasha to Ruiru Movers" },
  { href: '/naivasha-to-kiambu-movers', label: "Naivasha to Kiambu Movers" }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader quoteHref="#about-quote-form" />

      <main className="flex-1">
        <HeroWithFloatingQuote
          badgeText="Based in Naivasha  Two-Way Moves Across Kenya"
          title="About Swift Relocation Movers"
          subtitle="Rooted in Naivasha, Nakuru County, Swift Relocation Movers handles organized home, apartment, and office relocation within Naivasha, from Naivasha to any town in Kenya, and from anywhere in the country into Naivasha."
          heroImage="/Images/Swift Movers Team Naivasha.webp"
          heroAlt="Swift Relocation Movers team in Naivasha"
          initialMoveCategory="cross_country"
          fullFormAnchor="#about-quote-form"
          headingTag="h2"
        />

        <section className="py-10 sm:py-12 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#B45309]">
                The People &amp; Fleet Behind Every Move
              </p>
              <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#1E4976]">
                Local Naivasha Expertise, Nationwide Reach
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md">
              Whether you are relocating into Naivasha from another county or moving out to a new city, our team manages every stage cleanly.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {TEAM_FLEET_PHOTOS.map((photo) => (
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

        <section className="py-10 sm:py-12 mx-auto max-w-6xl px-4 sm:px-6 border-t border-slate-200/80 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="inline-flex rounded-xl bg-[#1E4976]/10 p-2.5 text-[#1E4976]">
              <MapPin className="h-5 w-5" />
            </div>
            <h2 className="mt-3 text-lg font-extrabold text-[#1E4976]">Naivasha Roots</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Operating out of Naivasha with practical knowledge of local estates, compounds, access roads, and schedules from Lake View and Mirera to Karagita, Kayole, Kabati, Kihoto, and Longonot.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="inline-flex rounded-xl bg-[#F7941D]/15 p-2.5 text-[#F7941D]">
              <Truck className="h-5 w-5" />
            </div>
            <h2 className="mt-3 text-lg font-extrabold text-[#1E4976]">Both Ways Across Kenya</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Structured relocations from anywhere in Kenya (Nairobi, Nakuru, Mombasa, Eldoret, Kisumu, Ruiru, Kiambu &amp; beyond) into Naivasha"and from Naivasha to any destination nationwide.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="inline-flex rounded-xl bg-emerald-600/10 p-2.5 text-emerald-700">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 className="mt-3 text-lg font-extrabold text-[#1E4976]">Care From Start to Setup</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Focused on careful wrapping, packing, loading, transport, unloading, unpacking, and room arranging"including curtain fitting, kitchen setup, bed spreading, and closet arrangement.
            </p>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-100/70 py-10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-lg font-extrabold text-[#1E4976]">Popular Two-Way Relocation Corridors</h2>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {CORRIDOR_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-[#1E4976] hover:border-[#F7941D] hover:text-[#F7941D] transition-colors flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-14 mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#B45309]">
              Plan Your Move
            </p>
            <h2 className="text-2xl font-extrabold text-[#1E4976]">
              Request a Tailored Relocation Quote
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Share your house or office size, pickup town or estate, drop-off location, floor details, and preferred moving date to receive a reference number and fast follow-up.
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold">
              <Link href="/services" className="text-[#1E4976] hover:text-[#F7941D]">
                Explore Services '
              </Link>
              <Link href="/contact" className="text-[#1E4976] hover:text-[#F7941D]">
                Contact Us '
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm id="about-quote-form=" initialMoveCategory="cross_country" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}