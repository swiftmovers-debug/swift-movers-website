import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import InquiryForm from "@/components/InquiryForm";

export const metadata = {
  title: "Movers in Maili Mbili, Naivasha | Swift Relocation Movers",
  description: "House moving, packing, and furniture transport in Maili Mbili, Naivasha."
};

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <SiteHeader quoteHref="/contact#detailed-quote" />
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-14 space-y-10">
        <div className="space-y-3 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">Naivasha Coverage Area</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E4976]">Movers & Transport in Maili Mbili, Naivasha</h1>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">Local moves within Maili Mbili, Naivasha and two-way trips across Kenya.</p>
          <div className="pt-2 flex flex-wrap gap-3 text-xs font-bold">
            <Link href="/" className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-[#1E4976] hover:bg-slate-100">
              Back to Homepage
            </Link>
            <Link href="/services" className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-[#1E4976] hover:bg-slate-100">
              All Services
            </Link>
          </div>
        </div>
        <InquiryForm id="route-quote" initialPickup="Naivasha" />
      </main>
      <SiteFooter />
    </div>
  );
}