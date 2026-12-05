import Link from "next/link";
import { PhoneCall, MessageCircle } from "lucide-react";

const PHONE_DISPLAY = process.env.NEXT_PUBLIC_PHONE_DISPLAY || "0113 769 913";
const PHONE_TEL = "tel:+254113769913";
const WHATSAPP_LINK =
  "https://wa.me/254113769913?text=" +
  encodeURIComponent("Hello Swift Relocation Movers, I would like a moving quote.");

const ROUTE_LINKS = [
  { href: "/naivasha-to-nairobi-movers", label: "Naivasha to Nairobi" },
  { href: "/naivasha-to-nakuru-movers", label: "Naivasha to Nakuru" },
  { href: "/naivasha-to-ruiru-movers", label: "Naivasha to Ruiru" },
  { href: "/naivasha-to-kiambu-movers", label: "Naivasha to Kiambu" }
];

export function SiteHeader({ quoteHref = "#route-quote-form" }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-18 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-3">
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
        </Link>

        <nav className="hidden lg:flex items-center gap-5 text-sm font-semibold text-slate-600">
          <Link href="/about" className="hover:text-[#1E4976] transition-colors">
            About Us
          </Link>
          {ROUTE_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-[#1E4976] transition-colors">
              {item.label}
            </Link>
          ))}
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
            href={quoteHref}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F7941D] px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#e08212] transition-colors shadow-2xs"
          >
            Get Free Quote
          </a>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-[#1E4976] text-white py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/Images/Swift Movers Logo.jpeg"
              alt="Swift Relocation Movers Logo"
              className="h-10 w-10 rounded-full object-cover border border-white/20"
            />
            <div>
              <p className="text-sm font-extrabold">Swift Relocation Movers</p>
              <p className="text-xs text-slate-300">
                Naivasha, Nakuru County, Kenya • Moving, Cleaning &amp; Fumigation
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
            <a href={PHONE_TEL} className="text-[#FDB913] hover:underline">
              Call / WhatsApp: {PHONE_DISPLAY}
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-emerald-300 hover:underline"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp Chat
            </a>
          </div>
        </div>

        <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-300">
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
            {ROUTE_LINKS.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white transition-colors">
                {item.label}
              </Link>
            ))}
          </div>
          <span>© {new Date().getFullYear()} Swift Relocation Movers</span>
        </div>
      </div>
    </footer>
  );
}
