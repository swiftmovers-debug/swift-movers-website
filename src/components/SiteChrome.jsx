import Link from "next/link";
import { ChevronDown, PhoneCall, MessageCircle } from "lucide-react";

const PHONE_DISPLAY = process.env.NEXT_PUBLIC_PHONE_DISPLAY || "0113 769 913";
const PHONE_TEL = "tel:+254113769913";
const WHATSAPP_LINK =
  "https://wa.me/254113769913?text=" +
  encodeURIComponent("Hello Swift Relocation Movers, I would like a moving quote.");

const COVERAGE_ROUTES = [
  { href: "/naivasha-to-nairobi-movers", label: "Naivasha ↔ Nairobi" },
  { href: "/naivasha-to-nakuru-movers", label: "Naivasha ↔ Nakuru" },
  { href: "/naivasha-to-ruiru-movers", label: "Naivasha ↔ Ruiru" },
  { href: "/naivasha-to-kiambu-movers", label: "Naivasha ↔ Kiambu" }
];

export function SiteHeader({ quoteHref = "/#detailed-quote" }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-18 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <img
            src={encodeURI("/Images/Swift Movers Logo.jpeg")}
            alt="Swift Relocation Movers Logo"
            className="h-10 w-10 rounded-full object-cover border border-slate-200 shadow-2xs"
          />
          <div className="leading-tight">
            <span className="block text-sm sm:text-base font-extrabold tracking-tight text-[#1E4976] whitespace-nowrap">
              Swift Relocation Movers
            </span>
            <span className="block text-[11px] font-semibold text-[#F7941D] whitespace-nowrap">
              To &amp; From Naivasha • Kenya-Wide
            </span>
          </div>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-5 text-sm font-semibold text-slate-700">
          <Link href="/" className="hover:text-[#1E4976] transition-colors whitespace-nowrap">
            Home
          </Link>
          <Link href="/services" className="hover:text-[#1E4976] transition-colors whitespace-nowrap">
            Services
          </Link>

          <div className="relative group">
            <button
              type="button"
              className="inline-flex items-center gap-1 hover:text-[#1E4976] transition-colors whitespace-nowrap py-2 cursor-pointer"
            >
              <span>Coverage</span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
            </button>
            <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute left-0 top-full w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-xl z-40">
              <Link
                href="/#coverage"
                className="block rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#1E4976]"
              >
                Naivasha &amp; Anywhere in Kenya
              </Link>
              <div className="my-1 border-t border-slate-100" />
              {COVERAGE_ROUTES.map((route) => (
                <Link
                  key={route.href}
                  href={route.href}
                  className="block rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#1E4976]"
                >
                  {route.label}
                </Link>
              ))}
            </div>
          </div>

          <Link href="/about" className="hover:text-[#1E4976] transition-colors whitespace-nowrap">
            About Us
          </Link>
          <Link href="/contact" className="hover:text-[#1E4976] transition-colors whitespace-nowrap">
            Contact Us
          </Link>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={PHONE_TEL}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[#1E4976]/25 bg-[#1E4976]/5 px-3 py-2 text-xs font-bold text-[#1E4976] hover:bg-[#1E4976]/10 transition-colors whitespace-nowrap"
          >
            <PhoneCall className="h-3.5 w-3.5 text-[#F7941D]" />
            {PHONE_DISPLAY}
          </a>
          <a
            href={quoteHref}
            className="inline-flex items-center justify-center rounded-xl bg-[#F7941D] px-3.5 py-2.5 text-xs font-bold text-white hover:bg-[#e08212] transition-colors shadow-2xs whitespace-nowrap"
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
              src={encodeURI("/Images/Swift Movers Logo.jpeg")}
              alt="Swift Relocation Movers Logo"
              className="h-10 w-10 rounded-full object-cover border border-white/20"
            />
            <div>
              <p className="text-sm font-extrabold">Swift Relocation Movers</p>
              <p className="text-xs text-slate-300">
                Naivasha, Nakuru County • Two-Way Moves To &amp; From Anywhere in Kenya • Wrapping, Packing &amp; Room Setup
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
            <Link href="/services" className="hover:text-white transition-colors">Services</Link>
            <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link>
            {COVERAGE_ROUTES.map((route) => (
              <Link key={route.href} href={route.href} className="hover:text-white transition-colors">
                {route.label}
              </Link>
            ))}
          </div>
          <span>© {new Date().getFullYear()} Swift Relocation Movers</span>
        </div>
      </div>
    </footer>
  );
}