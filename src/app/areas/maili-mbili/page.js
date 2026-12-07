import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import InquiryForm from "@/components/InquiryForm";
import { LINKED_NAIVASHA_AREAS, SERVICE_LANDING_PAGES, CORRIDORS, SITE_CONFIG } from "@/lib/routesData";

const SLUG = "maili-mbili";
const area = LINKED_NAIVASHA_AREAS.find((item) => item.slug === SLUG) || LINKED_NAIVASHA_AREAS[0];
const nearbyAreas = LINKED_NAIVASHA_AREAS.filter((item) => item.slug !== area.slug);

export const metadata = {
  title: `Movers in ${area.name}, Naivasha | ${SITE_CONFIG.businessName}`,
  description: area.summary
};

export default function AreaPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <SiteHeader quoteHref="#area-quote" />
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-14 space-y-10">
        <div className="space-y-3 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">Naivasha Coverage Area</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E4976]">
            House Movers &amp; Transport in {area.name}, Naivasha
          </h1>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            {area.summary} We handle local moves within {area.name}, shifts to other Naivasha neighborhoods, and two-way relocations across Kenya. {SITE_CONFIG.hoursLabel}.
          </p>
        </div>

        <section id="area-quote">
          <InquiryForm id="area-quote-form" initialPickup={`${area.name}, Naivasha`} />
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-slate-200 pt-8">
          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#1E4976]">Nearby Naivasha Estates &amp; Areas</h2>
            <div className="flex flex-wrap gap-2">
              {nearbyAreas.map((item) => (
                <Link
                  key={item.slug}
                  href={`/areas/${item.slug}`}
                  className="inline-flex min-h-[40px] items-center rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-[#1E4976] hover:bg-slate-100"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#1E4976]">Services &amp; Highway Corridors from {area.name}</h2>
            <div className="flex flex-wrap gap-2">
              {SERVICE_LANDING_PAGES.slice(0, 4).map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className="inline-flex min-h-[40px] items-center rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-[#1E4976] hover:bg-slate-100"
                >
                  {srv.linkLabel}
                </Link>
              ))}
              {CORRIDORS.slice(0, 4).map((route) => (
                <Link
                  key={route.slug}
                  href={`/${route.slug}`}
                  className="inline-flex min-h-[40px] items-center rounded-xl border border-[#1E4976]/20 bg-[#1E4976]/5 px-3.5 py-2 text-xs font-bold text-[#1E4976] hover:bg-[#1E4976]/10"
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