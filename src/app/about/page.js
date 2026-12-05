import Link from "next/link";
import { MapPin, Truck, ShieldCheck, ArrowRight } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import HeroWithFloatingQuote from "@/components/HeroWithFloatingQuote";
import InquiryForm from "@/components/InquiryForm";

export const metadata = {
  title: "About Us | Swift Relocation Movers — Naivasha & Across Kenya",
  description:
    "Learn about Swift Relocation Movers based in Naivasha, Nakuru County—providing structured home, apartment, and office relocation across Naivasha and corridors to Nairobi, Nakuru, Ruiru, Kiambu, and nationwide."
};

const CORRIDOR_LINKS = [
  { href: "/naivasha-to-nairobi-movers", label: "Naivasha to Nairobi Movers" },
  { href: "/naivasha-to-nakuru-movers", label: "Naivasha to Nakuru Movers" },
  { href: "/naivasha-to-ruiru-movers", label: "Naivasha to Ruiru Movers" },
  { href: "/naivasha-to-kiambu-movers", label: "Naivasha to Kiambu Movers" }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader quoteHref="#about-quote-form" />

      <main className="flex-1">
        <HeroWithFloatingQuote
          badgeText="Based in Naivasha • Serving All of Kenya"
          title="About Swift Relocation Movers"
          subtitle="Rooted in Naivasha, Nakuru County, Swift Relocation Movers delivers organized home, apartment, and office relocation—across Naivasha estates and along corridors to Nairobi, Nakuru, Ruiru, Kiambu, and nationwide."
          heroImage="/Images/Swift Movers Team Naivasha.jpeg"
          heroAlt="Swift Relocation Movers team in Naivasha"
          initialPickup="Naivasha"
          initialMoveCategory="cross_country"
          fullFormAnchor="#about-quote-form"
        />

        <section className="py-12 sm:py-14 mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="inline-flex rounded-xl bg-[#1E4976]/10 p-2.5 text-[#1E4976]">
              <MapPin className="h-5 w-5" />
            </div>
            <h2 className="mt-3 text-lg font-extrabold text-[#1E4976]">Naivasha Roots</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Operating out of Naivasha with practical knowledge of local estates, compounds, access roads, and schedules from Lake View and Mirera to Karagita, Kayole, and Longonot.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="inline-flex rounded-xl bg-[#F7941D]/15 p-2.5 text-[#F7941D]">
              <Truck className="h-5 w-5" />
            </div>
            <h2 className="mt-3 text-lg font-extrabold text-[#1E4976]">Corridor &amp; Nationwide Moves</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Structured relocations along high-demand routes between Naivasha and Nairobi, Nakuru, Ruiru, Kiambu, and destinations across Kenya.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="inline-flex rounded-xl bg-emerald-600/10 p-2.5 text-emerald-700">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 className="mt-3 text-lg font-extrabold text-[#1E4976]">Care From Start to Setup</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Focused on careful wrapping, packing, loading, transport, unloading, unpacking, and room arranging—including curtain fitting, kitchen setup, bed spreading, and closet arrangement.
            </p>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-100/70 py-10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-lg font-extrabold text-[#1E4976]">Popular Relocation Corridors</h2>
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
            <p className="text-xs font-bold uppercase tracking-wider text-[#F7941D]">
              Plan Your Move
            </p>
            <h2 className="text-2xl font-extrabold text-[#1E4976]">
              Request a Tailored Relocation Quote
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Share your house or office size, pickup and drop-off locations, floor details, and preferred moving date to receive a reference number and fast follow-up.
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold">
              <Link href="/services" className="text-[#1E4976] hover:text-[#F7941D]">
                Explore Services →
              </Link>
              <Link href="/contact" className="text-[#1E4976] hover:text-[#F7941D]">
                Contact Us →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm id="about-quote-form" initialPickup="Naivasha" initialMoveCategory="cross_country" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}