"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, PhoneCall } from "lucide-react";

const PHONE_DISPLAY = process.env.NEXT_PUBLIC_PHONE_DISPLAY || "0113 769 913";
const PHONE_TEL = "tel:+254113769913";

const COVERAGE_ROUTES = [
  { href: "/naivasha-to-nairobi-movers", label: "Naivasha <-> Nairobi" },
  { href: "/naivasha-to-nakuru-movers", label: "Naivasha <-> Nakuru" },
  { href: "/naivasha-to-ruiru-movers", label: "Naivasha <-> Ruiru" },
  { href: "/naivasha-to-kiambu-movers", label: "Naivasha <-> Kiambu" }
];

export function SiteHeader({ quoteHref = "#quick-quote" }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-3.5 sm:px-6 h-18 flex items-center justify-between gap-2 sm:gap-3">
        <Link href="/" onClick={closeMenu} className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
          <img
            src={encodeURI("/Images/Swift Movers Logo.jpeg")}
            alt="Swift Relocation Movers Logo"
            className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-cover border border-slate-200 shadow-2xs shrink-0"
          />
          <div className="leading-tight min-w-0">
            <span className="block text-xs sm:text-base font-extrabold tracking-tight text-[#1E4976] truncate">
              Swift Relocation Movers
            </span>
            <span className="block text-[10px] sm:text-[11px] font-semibold text-[#b45309] truncate">
              Naivasha &amp; Kenya-Wide
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 text-sm font-semibold text-slate-700"
        >
          <Link href="/" className="inline-flex min-h-[44px] items-center hover:text-[#1E4976] transition-colors whitespace-nowrap">
            Home
          </Link>
          <Link href="/services" className="inline-flex min-h-[44px] items-center hover:text-[#1E4976] transition-colors whitespace-nowrap">
            Services
          </Link>

          <div className="relative group">
            <button
              type="button"
              className="inline-flex min-h-[44px] items-center gap-1 hover:text-[#1E4976] transition-colors whitespace-nowrap py-2 cursor-pointer"
            >
              <span>Coverage</span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-600" />
            </button>
            <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute left-0 top-full w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-xl z-40">
              <Link
                href="/#coverage"
                className="block rounded-lg px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#1E4976]"
              >
                Naivasha &amp; Anywhere in Kenya
              </Link>
              <div className="my-1 border-t border-slate-100" />
              {COVERAGE_ROUTES.map((route) => (
                <Link
                  key={route.href}
                  href={route.href}
                  className="block rounded-lg px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#1E4976]"
                >
                  {route.label}
                </Link>
              ))}
            </div>
          </div>

          <Link href="/about" className="inline-flex min-h-[44px] items-center hover:text-[#1E4976] transition-colors whitespace-nowrap">
            About Us
          </Link>
          <Link href="/contact" className="inline-flex min-h-[44px] items-center hover:text-[#1E4976] transition-colors whitespace-nowrap">
            Detailed Quote
          </Link>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            href={PHONE_TEL}
            className="hidden sm:inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#1E4976]/25 bg-[#1E4976]/5 px-3 py-2 text-xs font-bold text-[#1E4976] hover:bg-[#1E4976]/10 transition-colors whitespace-nowrap"
          >
            <PhoneCall className="h-3.5 w-3.5 text-[#b45309] shrink-0" />
            <span>{PHONE_DISPLAY}</span>
          </a>
          <a
            href={quoteHref}
            onClick={closeMenu}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#F7941D] px-3 sm:px-3.5 py-2 text-xs font-bold text-white hover:bg-[#e08212] transition-colors shadow-2xs whitespace-nowrap"
          >
            <span className="sm:hidden">Quote</span>
            <span className="hidden sm:inline">Quick Instant Quote</span>
          </a>
          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white text-[#1E4976] hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-lg space-y-4"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-slate-100 text-sm font-semibold text-slate-800">
            <Link href="/" onClick={closeMenu} className="flex min-h-[44px] items-center hover:text-[#1E4976]">
              Home
            </Link>
            <Link href="/services" onClick={closeMenu} className="flex min-h-[44px] items-center hover:text-[#1E4976]">
              Services
            </Link>
            <Link href="/about" onClick={closeMenu} className="flex min-h-[44px] items-center hover:text-[#1E4976]">
              About Us
            </Link>
            <Link href="/contact" onClick={closeMenu} className="flex min-h-[44px] items-center hover:text-[#1E4976]">
              Detailed Quote &amp; Contact
            </Link>
          </nav>

          <div className="space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#b45309]">
              Two-Way Relocation Corridors
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {COVERAGE_ROUTES.map((route) => (
                <Link
                  key={route.href}
                  href={route.href}
                  onClick={closeMenu}
                  className="flex min-h-[44px] items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-[#1E4976] hover:bg-slate-100"
                >
                  {route.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-[#1E4976] text-white py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Left: Brand & Short Bio */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={encodeURI("/Images/Swift Movers Logo.jpeg")}
                alt="Swift Relocation Movers Logo"
                className="h-10 w-10 rounded-full object-cover border border-white/20 shrink-0"
              />
              <div>
                <p className="text-base font-extrabold">Swift Relocation Movers</p>
                <p className="text-xs text-slate-300">Naivasha, Nakuru County</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              Founded in 2023 with 191 completed moves and a 10-person crew (8 men, 2 women). We handle house moving, same-building shifts, furniture &amp; shop furniture delivery, packing &amp; wrapping, and container transport using flatbeds with hydraulic lifts.
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-slate-200">
              <li><Link href="/" className="inline-flex min-h-[44px] items-center underline decoration-white/30 underline-offset-4 hover:text-[#FDB913]">Home</Link></li>
              <li><Link href="/services" className="inline-flex min-h-[44px] items-center underline decoration-white/30 underline-offset-4 hover:text-[#FDB913]">Services</Link></li>
              <li><Link href="/about" className="inline-flex min-h-[44px] items-center underline decoration-white/30 underline-offset-4 hover:text-[#FDB913]">About Us</Link></li>
              <li><Link href="/contact" className="inline-flex min-h-[44px] items-center underline decoration-white/30 underline-offset-4 hover:text-[#FDB913]">Detailed Quote</Link></li>
            </ul>
          </div>

          {/* Middle: Corridors */}
          <div className="lg:col-span-3 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#FDB913]">Corridors</p>
            <ul className="space-y-1 text-xs font-semibold text-white">
              <li>
                <Link href="/#coverage" className="inline-flex min-h-[44px] items-center underline decoration-white/35 underline-offset-4 hover:text-[#FDB913]">
                  Naivasha Estates &amp; Areas
                </Link>
              </li>
              {COVERAGE_ROUTES.map((route) => (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className="inline-flex min-h-[44px] items-center underline decoration-white/35 underline-offset-4 hover:text-[#FDB913]"
                  >
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Swift Movers Schedule + Social Profiles Below */}
          <div className="lg:col-span-4 space-y-4">
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FDB913]">Swift Movers Schedule</p>
              <p className="text-xs font-semibold text-white">Monday - Saturday: Open 24/7</p>
              <p className="text-xs text-slate-300">Two-way dispatch to &amp; from Naivasha across Kenya</p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/15">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FDB913]">Social Profiles</p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-semibold">
                <a
                  href="https://share.google/QugVQnZVMZXYPfFPY"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-white underline decoration-white/35 underline-offset-4 hover:text-[#FDB913]"
                >
                  Google Business Reviews
                </a>
                <a
                  href="https://www.facebook.com/swiftmoverslogistics/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-white underline decoration-white/35 underline-offset-4 hover:text-[#FDB913]"
                >
                  Facebook
                </a>
                <a
                  href="https://www.tiktok.com/@swift.movers.nvs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-white underline decoration-white/35 underline-offset-4 hover:text-[#FDB913]"
                >
                  TikTok
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-300">
          <span>Naivasha, Nakuru County - Kenya</span>
          <span>(c) {new Date().getFullYear()} Swift Relocation Movers</span>
        </div>
      </div>
    </footer>
  );
}