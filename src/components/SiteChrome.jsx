"use client";

import { useEffect, useState } from "react";
import { getBrandLogoSrc } from "@/lib/brandLogo";
import Link from "next/link";
import { ChevronDown, Menu, X, PhoneCall, Mail, MapPin, MessageCircle, FileText } from "lucide-react";
import { CORRIDORS, FEATURED_ESTATE_PAGES, SERVICE_LANDING_PAGES, SITE_CONFIG } from "@/lib/routesData";

const PHONE_DISPLAY = SITE_CONFIG.phoneDisplay;
const PHONE_TEL = `tel:${SITE_CONFIG.phoneInternational}`;
const CONTACT_EMAIL = SITE_CONFIG.email;
const GBP_LOCATION = SITE_CONFIG.gbpLocation;

function triggerQuoteAction(event, targetHref, afterAction) {
  if (typeof afterAction === "function") {
    afterAction();
  }
  if (!targetHref) return;

  if (targetHref.startsWith("#")) {
    const id = targetHref.slice(1);
    const el = document.getElementById(id);
    if (el) {
      event.preventDefault();
      if (window.location.hash !== targetHref) {
        window.history.replaceState(null, "", targetHref);
      }
      const y = el.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      const focusable = el.querySelector("input, select, textarea, button");
      if (focusable && typeof focusable.focus === "function") {
        setTimeout(() => focusable.focus({ preventScroll: true }), 250);
      }
      return;
    }
    event.preventDefault();
    window.dispatchEvent(new CustomEvent("swift:open-quote"));
    return;
  }

  const hashIdx = targetHref.indexOf("#");
  if (hashIdx !== -1) {
    const basePath = targetHref.slice(0, hashIdx) || "/";
    const hash = targetHref.slice(hashIdx);
    if (window.location.pathname === basePath) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        event.preventDefault();
        const y = el.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }
  }
}

export function SiteHeader({ quoteHref = "/contact" }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCoverageOpen, setMobileCoverageOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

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

  const closeMenu = () => { setMobileOpen(false); setMobileCoverageOpen(false); setMobileServicesOpen(false); };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-3.5 sm:px-6 h-18 flex items-center justify-between gap-2 sm:gap-3">
        <Link href="/" onClick={closeMenu} className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
          {(() => {
            const isFestiveLogo = getBrandLogoSrc("light") !== "/Images/Swift Movers Logo.webp";
            const headerLogoSrc = isFestiveLogo
              ? "/Images/new-year-logo-ring.webp"
              : "/Images/Swift Movers Logo.webp";
            return (
              <span
                className={`inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full overflow-hidden transition-shadow ${
                  isFestiveLogo
                    ? "bg-[#0c1d30] ring-2 ring-[#FDB913] p-0.5 shadow-sm"
                    : "border border-slate-200 bg-white shadow-2xs"
                }`}
              >
                <img
                  src={encodeURI(headerLogoSrc)}
                  alt={isFestiveLogo ? "Swift Relocation Movers 2027 Festive Logo" : "Swift Relocation Movers Logo"}
                  className={`h-full w-full rounded-full ${
                    isFestiveLogo ? "object-contain" : "object-cover"
                  }`}
                />
              </span>
            );
          })()}
          <div className="leading-tight min-w-0">
            <span className="block text-xs sm:text-base font-extrabold tracking-tight text-[#1E4976] truncate">
              {SITE_CONFIG.businessName}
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
          <div className="relative group">
            <Link
              href="/services"
              className="inline-flex min-h-[44px] items-center gap-1 hover:text-[#1E4976] transition-colors whitespace-nowrap py-2"
            >
              <span>Services</span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-600" />
            </Link>
            <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute left-0 top-full w-[24rem] max-w-[90vw] rounded-xl border border-slate-200 bg-white p-3 shadow-xl z-40">
              <Link
                href="/services"
                className="block rounded-lg bg-[#1E4976]/5 px-2.5 py-2 text-xs font-extrabold text-[#1E4976] hover:bg-[#1E4976]/10 mb-1.5"
              >
                All Moving &amp; Transport Services
              </Link>
              <div className="space-y-1">
                {SERVICE_LANDING_PAGES.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/services/${srv.slug}`}
                    className="block rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#1E4976]"
                  >
                    {srv.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="relative group">
            <button
              type="button"
              className="inline-flex min-h-[44px] items-center gap-1 hover:text-[#1E4976] transition-colors whitespace-nowrap py-2 cursor-pointer"
            >
              <span>Coverage</span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-600" />
            </button>
            <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute left-1/2 -translate-x-1/2 top-full w-[38rem] max-w-[92vw] rounded-xl border border-slate-200 bg-white p-4 shadow-xl z-40">
              <div className="mb-2.5">
                <p className="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#b45309]">
                  Naivasha Estates
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {FEATURED_ESTATE_PAGES.map((estate) => (
                    <Link
                      key={estate.slug}
                      href={`/areas/${estate.slug}`}
                      className="block rounded-lg border border-slate-100 bg-slate-50/70 px-2.5 py-2 text-xs font-bold text-[#1E4976] hover:bg-slate-100 truncate"
                    >
                      {estate.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-100 pt-2.5">
                <p className="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#b45309]">
                  Two-Way Corridors
                </p>
                <div className="grid grid-cols-2 gap-1">
                  {CORRIDORS.map((route) => (
                    <Link
                      key={route.slug}
                      href={`/${route.slug}`}
                      className="block rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#1E4976] truncate"
                    >
                      {route.label}
                    </Link>
                  ))}
                </div>
              </div>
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
          <a href={quoteHref} onClick={(e) => triggerQuoteAction(e, quoteHref, closeMenu)}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#B45309] px-3 sm:px-3.5 py-2 text-xs font-bold text-white hover:bg-[#e08212] transition-colors shadow-2xs whitespace-nowrap"
          >
            <span className="sm:hidden">Quote</span>
            <span className="hidden sm:inline">Get a Quote</span>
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
          className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-24 shadow-xl max-h-[calc(100svh-4.5rem)] overflow-y-auto space-y-3"
        >
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2 text-xs font-bold text-[#1E4976]">
            <Link
              href="/"
              onClick={closeMenu}
              className="flex min-h-[42px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 hover:border-[#F7941D] hover:bg-orange-50/50 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={closeMenu}
              className="flex min-h-[42px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 hover:border-[#F7941D] hover:bg-orange-50/50 transition-colors"
            >
              About Us
            </Link>
            <Link
              href="/contact"
              onClick={closeMenu}
              className="flex min-h-[42px] items-center justify-center rounded-xl border border-[#F7941D]/40 bg-orange-50/70 px-3 py-2 text-[#b45309] hover:bg-orange-100/70 transition-colors"
            >
              Detailed Quote
            </Link>
          </nav>

          <div className="rounded-xl border border-slate-200 bg-slate-50/60 overflow-hidden">
            <button
              type="button"
              aria-expanded={mobileServicesOpen}
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              className="w-full flex min-h-[44px] items-center justify-between px-3.5 py-2.5 text-left text-xs font-extrabold text-[#1E4976] hover:bg-slate-100/70 transition-colors cursor-pointer"
            >
              <span>Services ({SERVICE_LANDING_PAGES.length})</span>
              <ChevronDown
                className={`h-4 w-4 text-[#F7941D] transition-transform duration-150 ${
                  mobileServicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {mobileServicesOpen && (
              <div className="border-t border-slate-200 bg-white p-2.5 space-y-1">
                <Link
                  href="/services"
                  onClick={closeMenu}
                  className="block rounded-lg bg-[#1E4976]/5 px-2.5 py-2 text-xs font-extrabold text-[#1E4976]"
                >
                  All Moving &amp; Transport Services
                </Link>
                {SERVICE_LANDING_PAGES.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/services/${srv.slug}`}
                    onClick={closeMenu}
                    className="block rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#1E4976]"
                  >
                    {srv.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/60 overflow-hidden">
            <button
              type="button"
              aria-expanded={mobileCoverageOpen}
              onClick={() => setMobileCoverageOpen((prev) => !prev)}
              className="w-full flex min-h-[44px] items-center justify-between px-3.5 py-2.5 text-left text-xs font-extrabold text-[#1E4976] hover:bg-slate-100/70 transition-colors cursor-pointer"
            >
              <span>Coverage: Estates &amp; Two-Way Routes ({FEATURED_ESTATE_PAGES.length + CORRIDORS.length})</span>
              <ChevronDown
                className={`h-4 w-4 text-[#F7941D] transition-transform duration-150 ${
                  mobileCoverageOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {mobileCoverageOpen && (
              <div className="border-t border-slate-200 bg-white p-3 space-y-3">
                <div className="space-y-1.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#B45309]">
                    Naivasha Estates
                  </p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {FEATURED_ESTATE_PAGES.map((estate) => (
                      <Link
                        key={estate.slug}
                        href={`/areas/${estate.slug}`}
                        onClick={closeMenu}
                        className="flex min-h-[38px] items-center justify-center rounded-lg border border-[#1E4976]/20 bg-[#1E4976]/5 px-2 py-1.5 text-center text-[11px] font-bold text-[#1E4976] hover:bg-[#1E4976]/10 truncate"
                      >
                        {estate.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5 border-t border-slate-100 pt-2.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#B45309]">
                    Two-Way Corridors
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {CORRIDORS.map((route) => (
                      <Link
                        key={route.slug}
                        href={`/${route.slug}`}
                        onClick={closeMenu}
                        className="flex min-h-[38px] items-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:border-[#F7941D] hover:text-[#1E4976] truncate"
                      >
                        {route.town}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-[#1E4976] text-white pt-12 pb-24 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={encodeURI(getBrandLogoSrc("dark"))}
                alt="Swift Relocation Movers Logo"
                className="h-10 w-10 rounded-full object-cover border border-white/20 shrink-0"
              />
              <div>
                <p className="text-base font-extrabold">{SITE_CONFIG.businessName}</p>
                <p className="text-xs text-slate-200 inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#FDB913] shrink-0" />
                  <span>{GBP_LOCATION}</span>
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">
              House moving, apartment shifts, shop furniture transport, packing and wrapping, and hydraulic flatbed container transport across Kenya.
            </p>
            <div className="text-xs font-semibold text-white">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex min-h-[44px] items-center gap-1.5 underline decoration-white/35 underline-offset-4 hover:text-[#FDB913]"
              >
                <Mail className="h-3.5 w-3.5 text-[#FDB913] shrink-0" />
                <span>{CONTACT_EMAIL}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#FDB913]">Corridors</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 text-xs font-semibold text-white">
              {CORRIDORS.map((route) => (
                <li key={route.slug}>
                  <Link
                    href={`/${route.slug}`}
                    className="inline-flex min-h-[44px] items-center underline decoration-white/35 underline-offset-4 hover:text-[#FDB913]"
                  >
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FDB913]">Operating Hours</p>
              <p className="text-xs font-semibold text-white">{SITE_CONFIG.hoursLabel}</p>
              <p className="text-xs text-slate-200">Two-way dispatch across Kenya</p>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-white/15">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FDB913]">Social Profiles</p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="https://share.google/QugVQnZVMZXYPfFPY"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Business Reviews"
                  title="Google Business Reviews"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-[#FDB913] hover:text-[#0c1d30]"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                    <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z" />
                  </svg>
                  <span className="sr-only">Google Business Reviews</span>
                </a>
                <a
                  href="https://www.facebook.com/swiftmoverslogistics/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  title="Facebook"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-[#FDB913] hover:text-[#0c1d30]"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                    <path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.5v3.2h2.8V22h3.2Z" />
                  </svg>
                  <span className="sr-only">Facebook</span>
                </a>
                <a
                  href="https://www.instagram.com/swift_movers_logistics"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-[#FDB913] hover:text-[#0c1d30]"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                    <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
                  </svg>
                  <span className="sr-only">Instagram</span>
                </a>
                <a
                  href="https://www.tiktok.com/@swift.movers.nvs"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  title="TikTok"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-[#FDB913] hover:text-[#0c1d30]"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
                  </svg>
                  <span className="sr-only">TikTok</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-200">
          <span>&copy; {new Date().getFullYear()} {SITE_CONFIG.businessName}</span>
          <div className="flex flex-wrap items-center gap-5 font-semibold">
            <Link href="/privacy" className="underline decoration-white/35 underline-offset-4 hover:text-[#FDB913]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="underline decoration-white/35 underline-offset-4 hover:text-[#FDB913]">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function MobileBottomBar({ quoteHref = "/contact" }) {
  const digitsOnly = (SITE_CONFIG.whatsappNumber || SITE_CONFIG.phoneInternational || "").replace(/\D/g, "");
  const whatsappHref = digitsOnly
    ? `https://wa.me/${digitsOnly}?text=${encodeURIComponent("Hello Swift Relocation Movers, I would like a moving quote.")}`
    : "/contact";

  return (
    <>
    <div
      aria-label="Quick Mobile Actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur px-3 py-2 shadow-lg"
    >
      <div className="mx-auto max-w-md grid grid-cols-3 gap-2">
        <a
          href={PHONE_TEL}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-bold text-[#1E4976] hover:bg-slate-50 transition-colors"
        >
          <PhoneCall className="h-4 w-4 text-[#b45309] shrink-0" />
          <span>Call</span>
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#16803C] px-2.5 py-2 text-xs font-bold text-white hover:bg-[#136c32] transition-colors"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          <span>WhatsApp</span>
        </a>

        <a href={quoteHref} onClick={(e) => triggerQuoteAction(e, quoteHref)} className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#B45309] px-2.5 py-2 text-xs font-bold text-white hover:bg-[#e08212] transition-colors"
        >
          <FileText className="h-4 w-4 shrink-0" />
          <span>Quote</span>
        </a>
      </div>
    </div>

    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Swift Relocation Movers on WhatsApp"
      title="Chat on WhatsApp"
      className="hidden md:inline-flex fixed bottom-5 right-5 z-40 h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-2 ring-white/80 transition hover:scale-105 hover:bg-[#20bd5a] focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7 fill-current shrink-0" aria-hidden="true">
        <path d="M16 3C8.82 3 3 8.82 3 16c0 2.29.6 4.53 1.73 6.5L3.25 28.2l5.86-1.54A12.93 12.93 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3Zm0 23.8c-1.99 0-3.94-.53-5.64-1.54l-.4-.24-3.48.91.93-3.39-.26-.42A10.75 10.75 0 0 1 5.2 16C5.2 10.04 10.04 5.2 16 5.2S26.8 10.04 26.8 16 21.96 26.8 16 26.8Zm5.92-8.05c-.32-.16-1.92-.95-2.22-1.06-.3-.11-.52-.16-.74.16-.22.32-.85 1.06-1.04 1.28-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.22.05-.41-.03-.57-.08-.16-.74-1.79-1.02-2.45-.27-.64-.54-.56-.74-.57h-.63c-.22 0-.57.08-.87.41-.3.32-1.14 1.11-1.14 2.71s1.17 3.15 1.33 3.37c.16.22 2.3 3.51 5.57 4.92.78.34 1.39.54 1.86.69.78.25 1.49.21 2.05.13.63-.09 1.92-.78 2.19-1.54.27-.75.27-1.4.19-1.54-.08-.14-.3-.22-.62-.38Z" />
      </svg>
    </a>
    </>
  );
}