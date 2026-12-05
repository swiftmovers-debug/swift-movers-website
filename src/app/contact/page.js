import Link from "next/link";
import { PhoneCall, MessageCircle, MapPin, Clock } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import InquiryForm from "@/components/InquiryForm";

const PHONE_DISPLAY = process.env.NEXT_PUBLIC_PHONE_DISPLAY || "0113 769 913";
const PHONE_TEL = "tel:+254113769913";
const WHATSAPP_LINK =
  "https://wa.me/254113769913?text=" +
  encodeURIComponent("Hello Swift Relocation Movers, I would like to ask about a relocation quote.");

export const metadata = {
  title: "Contact Us | Swift Relocation Movers — Call or WhatsApp 0113 769 913",
  description:
    "Contact Swift Relocation Movers in Naivasha, Nakuru County. Call or WhatsApp 0113 769 913 or submit your relocation inquiry online."
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader quoteHref="#contact-quote-form" />

      <main className="flex-1">
        <section className="bg-[#163759] text-white py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#FDB913]">
              Direct Relocation Desk
            </p>
            <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight">
              Contact Swift Relocation Movers
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
              Reach out for local Naivasha moves or corridor relocations to Nairobi, Nakuru, Ruiru, Kiambu, and across Kenya.
            </p>
          </div>
        </section>

        <section className="py-12 sm:py-14 mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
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
                    Open WhatsApp Chat →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#F7941D] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-extrabold text-[#1E4976]">Base &amp; Corridors</h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Naivasha, Nakuru County • Serving Nairobi, Nakuru, Ruiru, Kiambu &amp; nationwide.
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
                <Link href="/services" className="text-[#1E4976] hover:text-[#F7941D]">View Services →</Link>
                <Link href="/about" className="text-[#1E4976] hover:text-[#F7941D]">About Us →</Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm id="contact-quote-form" initialPickup="Naivasha" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}


