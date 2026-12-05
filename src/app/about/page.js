import Link from "next/link";
import { ShieldCheck, Truck, Sparkles, MapPin, PhoneCall, ArrowRight } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import InquiryForm from "@/components/InquiryForm";

const PHONE_DISPLAY = process.env.NEXT_PUBLIC_PHONE_DISPLAY || "0113 769 913";
const PHONE_TEL = "tel:+254113769913";

export const metadata = {
  title: "About Us | Swift Relocation Movers in Naivasha & Kenya",
  description:
    "Learn about Swift Relocation Movers in Naivasha, Nakuru County—our vetted crew, protective packing, moving, cleaning, and fumigation services, and popular inter-town routes."
};

const POPULAR_ROUTES = [
  { href: "/naivasha-to-nairobi-movers", title: "Naivasha to Nairobi Movers", desc: "A104 residential & office moves" },
  { href: "/naivasha-to-nakuru-movers", title: "Naivasha to Nakuru Movers", desc: "Fast inter-town moves across Nakuru County" },
  { href: "/naivasha-to-ruiru-movers", title: "Naivasha to Ruiru Movers", desc: "Smooth moves toward Ruiru & Thika corridor" },
  { href: "/naivasha-to-kiambu-movers", title: "Naivasha to Kiambu Movers", desc: "Careful home & commercial moves to Kiambu" }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader quoteHref="#about-quote-form" />

      <main className="flex-1">
        <section className="bg-[#163759] text-white py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FDB913]/50 bg-[#122d49]/80 px-3 py-1 text-xs font-semibold text-[#FDB913]">
              <MapPin className="h-3.5 w-3.5" />
              Based in Naivasha • Serving All of Kenya
            </div>
            <h1 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight max-w-3xl">
              About Swift Relocation Movers
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
              Operating from Naivasha in Nakuru County, Swift Relocation Movers helps families, apartments, and businesses relocate cleanly and on schedule—both within Naivasha estates and along high-demand routes to Nairobi, Nakuru, Ruiru, Kiambu, and beyond.
            </p>
          </div>
        </section>

        <section className="py-12 sm:py-14 mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="inline-flex rounded-xl bg-[#1E4976]/10 p-2.5 text-[#1E4976]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 className="mt-3 text-base font-bold text-[#1E4976]">Careful Wrapping &amp; Handling</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              We protect TVs, glass dining pieces, sofas, mattresses, and kitchen appliances before loading so items arrive intact.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="inline-flex rounded-xl bg-[#1E4976]/10 p-2.5 text-[#1E4976]">
              <Truck className="h-5 w-5" />
            </div>
            <h2 className="mt-3 text-base font-bold text-[#1E4976]">Local &amp; Highway Coordination</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              From Lake View, Mirera, Karagita, and Kayole to Nairobi, Nakuru, Ruiru, and Kiambu, we plan routes, floors, and timing upfront.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="inline-flex rounded-xl bg-[#1E4976]/10 p-2.5 text-[#1E4976]">
              <Sparkles className="h-5 w-5" />
            </div>
            <h2 className="mt-3 text-base font-bold text-[#1E4976]">Moving, Cleaning &amp; Fumigation</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Alongside home and office moving, we support move-in/move-out cleaning and fumigation needs so your new space is ready.
            </p>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-slate-100/70 py-12 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
              Popular Routes From Naivasha
            </h2>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {POPULAR_ROUTES.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-[#F7941D] transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <h3 className="text-base font-bold text-[#1E4976]">{r.title}</h3>
                    <p className="mt-1 text-xs text-slate-600">{r.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#F7941D]">
                    Get route quote <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-14 mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F7941D]">
              Direct Desk
            </p>
            <h2 className="text-2xl font-extrabold text-[#1E4976]">
              Speak With Our Relocation Team
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Submit your move details to get an instant reference code, or call/WhatsApp us directly on{" "}
              <a href={PHONE_TEL} className="font-bold text-[#1E4976] underline">
                {PHONE_DISPLAY}
              </a>
              .
            </p>
            <div className="pt-2">
              <a
                href={PHONE_TEL}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1E4976] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#163759] transition-colors"
              >
                <PhoneCall className="h-4 w-4 text-[#F7941D]" />
                Call {PHONE_DISPLAY}
              </a>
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
