"use client";

import { useRef, useState } from "react";
import { Quote, Star, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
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
    quote: "I honestly cannot thank them enough. I had to move from Naivasha to Machakos on very short notice, and they completely..."
  }
];

export default function ReviewsSection({
  heading = "Verified Google Business Reviews",
  subheading = "Verified customer feedback from our Google Business Profile across Naivasha and out-of-town moves.",
  reviews = VERIFIED_GMB_REVIEWS,
  contextLabel = SITE_CONFIG.gbpLocation,
  id = "reviews"
}) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const verifiedReviews = Array.isArray(reviews)
    ? reviews.filter((item) => item && item.quote && item.author)
    : [];

  if (verifiedReviews.length === 0) {
    return null;
  }

  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "MovingCompany",
    "@id": `${SITE_CONFIG.domain}#moving-company-reviews`,
    name: SITE_CONFIG.businessName,
    url: SITE_CONFIG.domain,
    aggregateRating: {

      "@type": "AggregateRating",

      ratingValue: 5,

      bestRating: 5,

      worstRating: 1,

      reviewCount: verifiedReviews.length

    },

    review: verifiedReviews.map((item) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: item.author
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: 5,
        bestRating: 5,
        worstRating: 1
      },
      reviewBody: item.quote
    }))
  };

  const scrollToSlide = (targetIdx) => {
    const wrapped =
      ((targetIdx % verifiedReviews.length) + verifiedReviews.length) %
      verifiedReviews.length;
    setActiveIndex(wrapped);

    const track = trackRef.current;
    if (!track) return;
    const card = track.children[wrapped];
    if (card) {
      track.scrollTo({
        left: card.offsetLeft - track.offsetLeft,
        behavior: "smooth"
      });
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || !track.children.length) return;
    const cardWidth = track.children[0].getBoundingClientRect().width + 16;
    if (cardWidth <= 0) return;
    const nextIdx = Math.round(track.scrollLeft / cardWidth);
    const clamped = Math.max(0, Math.min(verifiedReviews.length - 1, nextIdx));
    if (clamped !== activeIndex) {
      setActiveIndex(clamped);
    }
  };

  return (
    <section
      id={id}
      aria-label="Verified Google Business Reviews"
      className="rounded-2xl border border-[#F7941D]/30 bg-white p-5 sm:p-7 space-y-5 shadow-xs"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
      />

      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-orange-100 pb-4">
        <div className="space-y-1 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#B45309]">
            {contextLabel}
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
            {heading}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {subheading}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            aria-label="Previous review slide"
            onClick={() => scrollToSlide(activeIndex - 1)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E4976]/20 bg-orange-50/60 text-[#1E4976] hover:bg-[#B45309] hover:text-white hover:border-[#F7941D] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next review slide"
            onClick={() => scrollToSlide(activeIndex + 1)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E4976]/20 bg-orange-50/60 text-[#1E4976] hover:bg-[#B45309] hover:text-white hover:border-[#F7941D] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-[#B45309] px-4 py-2 text-xs font-bold text-white hover:bg-[#e08212] transition-colors"
          >
            <Star className="h-3.5 w-3.5 fill-white text-white shrink-0" />
            <span>Google Business</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2"
      >
        {verifiedReviews.map((item, idx) => (
          <article
            key={`${item.author}-${idx}`}
            className="snap-start shrink-0 w-[86%] sm:w-[48%] lg:w-[32%] rounded-xl border-t-4 border-t-[#F7941D] border-x border-b border-slate-200 bg-gradient-to-b from-orange-50/45 to-white p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#F7941D]/15 text-[#F7941D]">
                <Quote className="h-4 w-4" />
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>
            <div className="border-t border-slate-200/80 pt-3 text-xs">
              <p className="font-bold text-[#1E4976]">{item.author}</p>
              <p className="text-slate-600">
                {[item.location, item.serviceOrEstate, item.date]
                  .filter(Boolean)
                  .join(" | ")}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="flex items-center justify-between gap-3 pt-1">
        <span className="text-xs font-semibold text-slate-600">
          Review {activeIndex + 1} of {verifiedReviews.length}
        </span>
        <div className="flex items-center gap-1.5">
          {verifiedReviews.map((item, idx) => (
            <button
              key={`${item.author}-dot-${idx}`}
              type="button"
              aria-label={`Go to review ${idx + 1} by ${item.author}`}
              onClick={() => scrollToSlide(idx)}
              className={
                idx === activeIndex
                  ? "h-2.5 w-6 rounded-full bg-[#F7941D] transition-all cursor-pointer"
                  : "h-2.5 w-2.5 rounded-full bg-slate-300 hover:bg-[#1E4976]/50 transition-all cursor-pointer"
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}