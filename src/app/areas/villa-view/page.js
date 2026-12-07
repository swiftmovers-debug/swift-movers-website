import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import InquiryForm from "@/components/InquiryForm";
import { FEATURED_ESTATE_PAGES, SERVICE_LANDING_PAGES, CORRIDORS, SITE_CONFIG } from "@/lib/routesData";

const SLUG = "villa-view";
const estate = FEATURED_ESTATE_PAGES.find((item) => item.slug === SLUG) || FEATURED_ESTATE_PAGES[0];
const siblingEstates = FEATURED_ESTATE_PAGES.filter((item) => item.slug !== estate.slug);

export const metadata = {
  title: `${estate.headline} | ${SITE_CONFIG.businessName}`,
  description: estate.summary
};

export default function FeaturedEstatePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <SiteHeader quoteHref="#estate-quote" />
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-14 space-y-10">
        <section className="space-y-4 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
            Executive Residential Moving &bull; Naivasha
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E4976]">{estate.headline}</h1>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{estate.summary}</p>
          <ul className="space-y-2.5 pt-1 text-sm text-slate-800">
            {estate.highlights.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#b45309] shrink-0 mt-1" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs font-semibold text-slate-600 pt-1">
            {SITE_CONFIG.hoursLabel} &bull; Direct dispatch: {SITE_CONFIG.phoneDisplay}
          </p>
        </section>

        <section id="estate-quote">
          <InquiryForm id="estate-quote-form" initialPickup={`${estate.name}, Naivasha`} />
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-slate-200 pt-8">
          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#1E4976]">Other Featured Naivasha Estates</h2>
            <div className="flex flex-wrap gap-2">
              {siblingEstates.map((item) => (
                <Link
                  key={item.slug}
                  href={`/areas/${item.slug}`}
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#1E4976] underline decoration-[#1E4976]/30 underline-offset-4 hover:bg-slate-100"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#1E4976]">Services &amp; Two-Way Corridors</h2>
            <div className="flex flex-wrap gap-2">
              {SERVICE_LANDING_PAGES.slice(0, 4).map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-[#1E4976] hover:bg-slate-100"
                >
                  {srv.linkLabel}
                </Link>
              ))}
              {CORRIDORS.slice(0, 4).map((route) => (
                <Link
                  key={route.slug}
                  href={`/${route.slug}`}
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-[#1E4976]/20 bg-[#1E4976]/5 px-3.5 py-2 text-xs font-bold text-[#1E4976] hover:bg-[#1E4976]/10"
                >
                  {route.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}