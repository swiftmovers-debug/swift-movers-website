import { Star, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/lib/routesData";

const GBP_REVIEWS_URL = "https://share.google/QugVQnZVMZXYPfFPY";

export default function GoogleReviewsSection() {
  return (
    <section id="reviews=" className="border-t border-slate-200 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
            Verified Customer Feedback
          </p>
          <h2 className="text-2xl font-extrabold text-[#1E4976]">
            Read {SITE_CONFIG.businessName} Reviews on Google
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            See feedback from clients who moved with us across {SITE_CONFIG.gbpLocation} and two-way routes across Kenya.
          </p>
          <div role="img" className="flex items-center gap-1 text-[#F7941D] pt-1" aria-label="5 out of 5 stars">
            <Star className="h-4 w-4 fill-current" />
            <Star className="h-4 w-4 fill-current" />
            <Star className="h-4 w-4 fill-current" />
            <Star className="h-4 w-4 fill-current" />
            <Star className="h-4 w-4 fill-current" />
          </div>
        </div>

        <a
          href={GBP_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#1E4976] px-5 py-3 text-sm font-bold text-white hover:bg-[#163759] transition-colors shrink-0"
        >
          <span>View Google Reviews</span>
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}