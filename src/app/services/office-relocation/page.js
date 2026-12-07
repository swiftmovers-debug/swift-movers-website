import Link from "next/link";
import { CheckCircle2, ArrowRight, Building2 } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import InquiryForm from "@/components/InquiryForm";
import { SERVICE_LANDING_PAGES, FEATURED_ESTATE_PAGES, CORRIDORS, SITE_CONFIG } from "@/lib/routesData";

const service = SERVICE_LANDING_PAGES.find((item) => item.slug === "office-relocation") || SERVICE_LANDING_PAGES[4];
const otherServices = SERVICE_LANDING_PAGES.filter((item) => item.slug !== "office-relocation");

export const metadata = {
  title: `Office Movers in Naivasha & Kenya | ${SITE_CONFIG.businessName}`,
  description:
    "Reliable office, shop, and commercial movers in Naivasha and across Kenya. Labeled packing, IT/electronics wrapping, furniture transport, and coordinated scheduling."
};

export default function OfficeMoversPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <SiteHeader quoteHref="#office-quote" />
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-14 space-y-12">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#b45309]">
              <Building2 className="h-3.5 w-3.5" />
              <span>Exclusive Commercial &amp; Office Relocation Page</span>
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E4976]">
              Office Movers in Naivasha &amp; Two-Way Kenya Corridors
            </h1>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {service.fullDescription} Whether you are shifting a small office, clinic, retail shop, or multi-room commercial workspace in Naivasha or between towns, we keep your workstations, electronics, and files organized for a smooth restart.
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
          </div>
          <div className="lg:col-span-5">
            <img
              src={encodeURI(service.image)}
              alt="Office movers packing and preparing commercial items"
              className="w-full h-64 sm:h-72 object-cover rounded-2xl border border-slate-200 shadow-sm"
            />
          </div>
        </section>

        <section id="office-quote">
          <InquiryForm
            id="office-relocation-quote"
            initialPickup="Naivasha"
            initialMoveCategory="commercial_office"
          />
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-slate-200 pt-10">
          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#1E4976]">Other Moving &amp; Transport Services</h2>
            <ul className="space-y-2 text-sm font-semibold">
              {otherServices.map((item) => (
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
              <h2 className="text-lg font-extrabold text-[#1E4976]">Commercial &amp; Highway Corridors</h2>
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
      </main>
      <SiteFooter />
    </div>
  );
}