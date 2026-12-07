import Link from "next/link";
import { CheckCircle2, MapPin } from "lucide-react";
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
      <SiteHeader quoteHref="#estate-quick-quote" />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-[#163759] text-white py-10 sm:py-14">
          <img
            src={encodeURI("/Images/Swift Movers Hero Image.jpg")}
            alt={`${estate.name}, Naivasha moving and relocation fleet`}
            className="absolute inset-0 h-full w-full object-cover object-[58%_center]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#122d49]/75 via-[#122d49]/65 to-[#122d49]/85"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 space-y-6">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FDB913]/50 bg-[#122d49]/80 px-3 py-1 text-xs font-semibold text-[#FDB913]">
                <MapPin className="h-3.5 w-3.5" />
                {estate.name}, Naivasha
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                {estate.headline}
              </h1>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                {estate.summary}
              </p>
            </div>

            <InquiryForm
              compact
              id="estate-quick-quote"
              initialPickup={`${estate.name}, Naivasha`}
            />
          </div>
        </section>

        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-14 space-y-10">
          <section className="space-y-4 max-w-3xl">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
              What We Handle in {estate.name}, Naivasha
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-800">
              {estate.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#b45309] shrink-0 mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs font-semibold text-slate-600 pt-1">
              {SITE_CONFIG.hoursLabel} &bull; Direct dispatch: {SITE_CONFIG.phoneDisplay} &bull; {SITE_CONFIG.email}
            </p>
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
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}