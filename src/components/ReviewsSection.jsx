import Link from "next/link";
import { Quote, Star, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/lib/routesData";

export const GOOGLE_REVIEWS_URL = "https://share.google/kDCyvxSGNqBlxgIYr";

export const VERIFIED_GMB_REVIEWS = [
  {
    author: "Patrick Chege",
    location: "Naivasha to Eldoret",
    serviceOrEstate: "Relocation",
    date: "12 weeks ago (GMB)",
    quote: "Thank you Swift Movers for making my relocation from Naivasha to Eldoret convenient and stress free. You are the real..."
  },
  {
    author: "Digifyme Tech",
    location: "Naivasha",
    serviceOrEstate: "Last-Minute Move",
    date: "12 weeks ago (GMB)",
    quote: "Swift Movers Naivasha genuinely saved me. Another company had let me down last minute, and I was panicking on my..."
  },
  {
    author: "Dennotruevillus Kirui",
    location: "Naivasha to Nakuru",
    serviceOrEstate: "Home Move",
    date: "Apr 26, 2025",
    quote: "Just a short move but an emotional one -- I was leaving my childhood home in Naivasha moving to Nakuru. The Swift Movers..."
  },
  {
    author: "James Amani",
    location: "Kenya Relocation",
    serviceOrEstate: "Relocation",
    date: "Apr 25, 2025 (Moved Apr 5, 2024)",
    quote: "I Moved on April 5, 2024 I was really anxious about relocating my..."
  },
  {
    author: "Samuel Gitonga",
    location: "Naivasha to Machakos",
    serviceOrEstate: "Short-Notice Move",
    date: "Apr 23, 2025",
    quote: "I honestly can't thank them enough. I had to move from Naivasha to Machakos on very short notice, and they completely..."
  }
];

export default function ReviewsSection({
  heading = "Verified Google Business Reviews",
  subheading = "Verified customer feedback from our Google Business Profile across Naivasha and out-of-town moves.",
  reviews = VERIFIED_GMB_REVIEWS,
  contextLabel = SITE_CONFIG.gbpLocation,
  id = "reviews",
  compact = false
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
            reviewBody: item.quote
          }))
        }
      : null;

  return (
    <section
      id={id}
      className={
        compact
          ? "rounded-2xl border border-white/15 bg-white/5 p-4 sm:p-5 space-y-4 text-white"
          : "rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6"
      }
    >
      {reviewSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
        />
      )}

      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-slate-200/20 pb-4">
        <div className="space-y-1 max-w-2xl">
          <p
            className={
              compact
                ? "text-[11px] font-bold uppercase tracking-wider text-[#FDB913]"
                : "text-xs font-bold uppercase tracking-wider text-[#b45309]"
            }
          >
            {contextLabel}
          </p>
          <h2
            className={
              compact
                ? "text-base sm:text-lg font-extrabold text-white"
                : "text-xl sm:text-2xl font-extrabold text-[#1E4976]"
            }
          >
            {heading}
          </h2>
          <p
            className={
              compact
                ? "text-xs text-slate-200 leading-relaxed"
                : "text-sm text-slate-600 leading-relaxed"
            }
          >
            {subheading}
          </p>
        </div>

        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={
            compact
              ? "inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-[#F7941D] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#e08212] transition-colors shrink-0"
              : "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#1E4976]/25 bg-[#1E4976]/5 px-4 py-2.5 text-xs font-bold text-[#1E4976] hover:bg-[#1E4976]/10 transition-colors shrink-0"
          }
        >
          <Star className="h-4 w-4 text-[#FDB913] shrink-0" />
          <span>Google Business Profile</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
        </a>
      </div>

      {verifiedReviews.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {verifiedReviews.map((item, idx) => (
            <article
              key={`${item.author}-${idx}`}
              className={
                compact
                  ? "rounded-xl border border-white/15 bg-[#122d49]/75 p-4 flex flex-col justify-between gap-3"
                  : "rounded-xl border border-slate-200 bg-slate-50/70 p-5 flex flex-col justify-between gap-4"
              }
            >
              <div className="space-y-2">
                <Quote
                  className={
                    compact ? "h-4 w-4 text-[#FDB913]" : "h-4 w-4 text-[#b45309]"
                  }
                />
                <p
                  className={
                    compact
                      ? "text-xs text-slate-100 leading-relaxed"
                      : "text-sm text-slate-700 leading-relaxed"
                  }
                >
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div
                className={
                  compact
                    ? "border-t border-white/10 pt-2.5 text-[11px]"
                    : "border-t border-slate-200/80 pt-3 text-xs"
                }
              >
                <p
                  className={
                    compact ? "font-bold text-white" : "font-bold text-[#1E4976]"
                  }
                >
                  {item.author}
                </p>
                <p className={compact ? "text-slate-300" : "text-slate-600"}>
                  {[item.location, item.serviceOrEstate, item.date]
                    .filter(Boolean)
                    .join(" | ")}
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div
          className={
            compact
              ? "rounded-xl border border-dashed border-white/20 bg-[#122d49]/60 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
              : "rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          }
        >
          <div className="space-y-0.5">
            <p
              className={
                compact
                  ? "text-xs font-bold text-white"
                  : "text-sm font-bold text-[#1E4976]"
              }
            >
              Only verified client reviews are published here
            </p>
            <p
              className={
                compact
                  ? "text-xs text-slate-300 leading-relaxed"
                  : "text-xs sm:text-sm text-slate-600 leading-relaxed"
              }
            >
              Visit our Google Business profile or add verified entries to VERIFIED_GMB_REVIEWS.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-[#F7941D] px-4 py-2 text-xs font-bold text-white hover:bg-[#e08212] transition-colors shrink-0"
          >
            Request a Quote
          </Link>
        </div>
      )}
    </section>
  );
}