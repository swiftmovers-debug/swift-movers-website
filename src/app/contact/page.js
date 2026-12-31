import Link from "next/link";
import { PhoneCall, MessageCircle, MapPin, Clock } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import HeroWithFloatingQuote from "@/components/HeroWithFloatingQuote";
import InquiryForm from "@/components/InquiryForm";
import NewYear2027Strip from "@/components/NewYear2027Strip";

const PHONE_DISPLAY = process.env.NEXT_PUBLIC_PHONE_DISPLAY || "0113 769 913";
const PHONE_TEL = "tel:+254113769913";
const WHATSAPP_LINK =
  "https://wa.me/254113769913?text=" +
  encodeURIComponent("Hello Swift Relocation Movers, I would like to ask about a relocation quote.");

export const metadata = {
  title: { absolute: "Contact Movers in Naivasha & Kenya | Swift Movers" },
  description:
    "Contact Swift Relocation Movers in Naivasha, Nakuru County. Call or WhatsApp 0113 769 913 for local Naivasha moves, outbound relocations nationwide, or moves from anywhere in Kenya into Naivasha."
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader quoteHref="#contact-quote-form" />

      <main className="flex-1">
        <HeroWithFloatingQuote
          badgeText="Direct Relocation Desk  To & From Naivasha"
          title="Contact Swift Relocation Movers"
          subtitle="Call or WhatsApp 0113 769 913 or start a quick quote above for local Naivasha moves, outbound relocations nationwide, and moves from anywhere in Kenya into Naivasha."
          heroImage="/Images/Swift Movers Team Uniform 1.webp"
          heroAlt="Swift Relocation Movers uniformed crew ready for relocation inquiries"
          initialMoveCategory="cross_country"
          fullFormAnchor="#contact-quote-form"
        />

        <section className="py-12 sm:py-14 mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="grid grid-cols-2 gap-3">
              <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
                <img
                  src={encodeURI("/Images/Swift Movers Team Uniform 1.webp")}
                  alt="Swift Relocation Movers uniformed crew"
                  className="h-36 w-full object-cover object-center"
                />
                <figcaption className="px-3 py-2 text-[11px] font-bold text-[#1E4976]">
                  Uniformed Moving Crew
                </figcaption>
              </figure>
              <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
                <img
                  src={encodeURI("/Images/Swift Movers Team Unloading a Truck.webp")}
                  alt="Swift Relocation Movers team unloading a relocation truck"
                  className="h-36 w-full object-cover object-center"
                />
                <figcaption className="px-3 py-2 text-[11px] font-bold text-[#1E4976]">
                  Careful Doorstep Unloading
                </figcaption>
              </figure>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-4">
              <div className="flex items-start gap-3">
                <PhoneCall className="h-5 w-5 text-[#F7941D] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-extrabold text-[#1E4976]">Phone &amp; Dispatch Line</h2>
                  <a href={PHONE_TEL} className="text-base font-bold text-slate-900 hover:text-[#F7941D]">
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-extrabold text-[#1E4976]">WhatsApp Quotes &amp; Media</h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Share item photos or short videos for faster quote confirmation.
                  </p>
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-1 text-xs font-bold text-emerald-700 hover:underline"
                  >
                    Open WhatsApp Chat '
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#F7941D] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-extrabold text-[#1E4976]">Base &amp; Two-Way Coverage</h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Based in Naivasha, Nakuru County  Moving within Naivasha, from Naivasha nationwide, and from anywhere in Kenya (Nairobi, Nakuru, Mombasa, Eldoret, Kisumu, Ruiru, Kiambu &amp; beyond) into Naivasha.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-[#F7941D] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-extrabold text-[#1E4976]">Booking &amp; Inquiries</h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Submit the form to receive a reference code immediately, then tap WhatsApp to attach details.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-3 text-xs font-bold">
                <Link href="/services" className="text-[#1E4976] hover:text-[#F7941D]">View Services</Link>
                <Link href="/about" className="text-[#1E4976] hover:text-[#F7941D]">About Us</Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-6">
              <NewYear2027Strip compact quoteHref="#contact-quote-form" />
            </div>
            <InquiryForm id="contact-quote-form" initialMoveCategory="cross_country" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}