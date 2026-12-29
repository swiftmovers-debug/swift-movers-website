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
            const headerLogoSrc = getBrandLogoSrc("light");
            const isFestiveLogo = headerLogoSrc !== "/Images/Swift Movers Logo.webp";
            return (
              <span className="relative inline-flex shrink-0">
                <img
                  src={encodeURI(headerLogoSrc)}
                  alt={isFestiveLogo ? "Swift Relocation Movers 2027 Festive Logo" : "Swift Relocation Movers Logo"}
                  className={`h-9 w-9 sm:h-10 sm:w-10 rounded-full object-cover shrink-0 transition-shadow ${
                    isFestiveLogo
                      ? "ring-2 ring-[#FDB913] border border-[#1E4976]/30 shadow-sm"
                      : "border border-slate-200 shadow-2xs"
                  }`}
                />
                {isFestiveLogo && (
                  <span className="absolute -bottom-1 -right-1.5 rounded-full bg-[#1E4976] px-1 py-[1px] text-[9px] font-bold leading-none text-[#FDB913] ring-1 ring-[#FDB913]/80">
                    27
                  </span>
                )}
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
  );
}