import Link from "next/link";
import { Quote, Star, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/lib/routesData";

const GOOGLE_REVIEWS_URL = "https://share.google/QugVQnZVMZXYPfFPY";

export default function ReviewsSection({
  heading = "Verified Client Reviews",
  subheading = "Read real customer feedback on our Google Business profile or add verified reviews as they come in.",
  reviews = [],
  contextLabel = SITE_CONFIG.gbpLocation,
  id = "reviews"
}) {
  const verifiedReviews = Array.isArray(reviews)
    ? reviews.filter((item) => item && item.quote && item.author)
    : [];

  const reviewSchema =
    verifiedReviews.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "MovingCompany",
          "@id": `${SITE_CONFIG.domain}#moving-company-reviews`,
          name: SITE_CONFIG.businessName,
          url: SITE_CONFIG.domain,
          review: verifiedReviews.map((item) => ({
            "@type": "Review",
            author: {
              "@type": "Person",
              name: item.author
            },
            reviewBody: item.quote,
            ...(item.date ? { datePublished: item.date } : {})
          }))
        }
      : null;

  return (
    <section id={id} className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
      {reviewSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
        />
      )}

      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
            {contextLabel}
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
            {heading}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {subheading}
          </p>
        </div>

        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#1E4976]/25 bg-[#1E4976]/5 px-4 py-2.5 text-xs font-bold text-[#1E4976] hover:bg-[#1E4976]/10 transition-colors shrink-0"
        >
          <Star className="h-4 w-4 text-[#b45309] shrink-0" />
          <span>Google Business Reviews</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
        </a>
      </div>

      {verifiedReviews.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {verifiedReviews.map((item, idx) => (
            <article
              key={`${item.author}-${idx}`}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <Quote className="h-4 w-4 text-[#b45309]" />
                <p className="text-sm text-slate-700 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="border-t border-slate-200/80 pt-3 text-xs">
                <p className="font-bold text-[#1E4976]">{item.author}</p>
                <p className="text-slate-600">
                  {[item.location, item.serviceOrEstate].filter(Boolean).join(" | ")}
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-bold text-[#1E4976]">
              Only verified client reviews are published here
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We do not display placeholder or unverified estate quotes. View our live Google Business profile or request a quote for your move.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#F7941D] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#e08212] transition-colors shrink-0"
          >
            Request a Quote
          </Link>
        </div>
      )}
    </section>
  );
}