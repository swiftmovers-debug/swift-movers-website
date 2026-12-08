import Link from "next/link";
import { CheckCircle2, ArrowRight, Truck } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import InquiryForm from "@/components/InquiryForm";
import { SERVICE_LANDING_PAGES, FEATURED_ESTATE_PAGES, CORRIDORS, SITE_CONFIG } from "@/lib/routesData";

const SLUG = "container-and-flatbed-transport";
const service = SERVICE_LANDING_PAGES.find((item) => item.slug === SLUG) || SERVICE_LANDING_PAGES[0];
const siblingServices = SERVICE_LANDING_PAGES.filter((item) => item.slug !== service.slug);
const defaultCategory = SLUG === "office-relocation=" ? "commercial_office=" : "local_naivasha";

export const metadata = {
  title: `${service.title} | ${SITE_CONFIG.businessName}`,
  description: service.shortDescription
};

export default function ServiceDetailPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <SiteHeader quoteHref="#service-quick-quote" />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-[#163759] text-white min-h-[calc(100svh-4.5rem)] flex flex-col py-8 sm:py-10">
          <img
            src={encodeURI(service.image)}
            alt={service.title}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#122d49]/80 via-[#122d49]/70 to-[#122d49]/88"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 flex-1 flex flex-col justify-between gap-8">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FDB913]/50 bg-[#122d49]/80 px-3 py-1 text-xs font-semibold text-[#FDB913]">
                <Truck className="h-3.5 w-3.5" />
                Naivasha &amp; Kenya-Wide Service
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                {service.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed max-w-2xl">
                {service.shortDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs font-semibold text-white max-w-2xl">
                {service.highlights.slice(0, 4).map((point) => (
                  <div key={point} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#FDB913] shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-auto w-full">
              <InquiryForm
              compact
              id="service-quick-quote"
              initialPickup="Naivasha"
              initialMoveCategory={defaultCategory}
            />
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-14 space-y-10">
          <section className="space-y-4 max-w-3xl">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
              What Is Included with {service.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {service.fullDescription}
            </p>
            <ul className="space-y-2.5 pt-1 text-sm text-slate-800">
              {service.highlights.map((point) => (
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

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-slate-200 pt-10">
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-[#1E4976]">Other Moving &amp; Transport Services</h2>
              <ul className="space-y-2 text-sm font-semibold">
                {siblingServices.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/services/${item.slug}`} className="inline-flex items-center gap-1.5 text-[#1E4976] hover:text-[#b45309]">
                      <span>{item.linkLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-extrabold text-[#1E4976]">Featured Naivasha Estates</h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  {FEATURED_ESTATE_PAGES.map((estate) => (
                    <Link
                      key={estate.slug}
                      href={`/areas/${estate.slug}`}
                      className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#1E4976] hover:bg-slate-100"
                    >
                      {estate.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-lg font-extrabold text-[#1E4976]">Popular Two-Way Routes</h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  {CORRIDORS.slice(0, 6).map((route) => (
                    <Link
                      key={route.slug}
                      href={`/${route.slug}`}
                      className="rounded-xl border border-[#1E4976]/20 bg-[#1E4976]/5 px-3 py-1.5 text-xs font-bold text-[#1E4976] hover:bg-[#1E4976]/10"
                    >
                      {route.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}