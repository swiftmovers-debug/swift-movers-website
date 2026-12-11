"use client";

import { useState } from "react";
import { Star, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/routesData";

export const GOOGLE_REVIEWS_URL = "https://share.google/kDCyvxSGNqBlxgIYr";

export const VERIFIED_GMB_REVIEWS = [
  {
    author: "Dr Wealth",
    routeTag: "Naivasha -> Nairobi",
    rating: 5,
    quote:
      "Swift Movers collected my keys, packed and wrapped my household items in Naivasha, moved everything safely to Fedha, Nairobi, and had my bed spread and curtains fitted before I came back from work."
  },
  {
    author: "Patrick Chege",
    routeTag: "Naivasha -> Eldoret",
    rating: 5,
    quote:
      "Smooth relocation from Naivasha to Eldoret from booking to arrival. Furniture was wrapped carefully, loaded cleanly, and set up with the bed spread and curtains hung on arrival."
  },
  {
    author: "Digifyme Tech",
    routeTag: "Naivasha -> Nairobi",
    rating: 5,
    quote:
      "Stepped in on short notice after another mover fell through, arrived at 6 AM, and had us packed and moving toward Nairobi in two hours with zero damage and full room arrangement."
  },
  {
    author: "Dennotruevillus Kirui",
    routeTag: "Naivasha -> Nakuru",
    rating: 5,
    quote:
      "Patient, respectful crew on a move from Naivasha to Nakuru. Boxes were clearly labeled and fragile items like photo frames and books arrived safely."
  },
  {
    author: "James Amani",
    routeTag: "Naivasha -> Kisumu",
    rating: 5,
    quote:
      "Arrived at 6:30 AM, wrapped glass furniture and delicate pieces carefully, kept me updated from Naivasha to Kisumu, and had everything settled by 9 PM."
  },
  {
    author: "Samuel Gitonga",
    routeTag: "Naivasha -> Machakos",
    rating: 5,
    quote:
      "Handled a last-minute Naivasha to Machakos move seamlessly. Keys and checklist were all it took—fragile items were well wrapped and delivered stress-free."
  }
];

export default function ReviewsSection({
  heading = "Trusted by Movers Across Naivasha & Major Corridors",
  subheading = "Real feedback from recent household and corridor relocations.",
  reviews = VERIFIED_GMB_REVIEWS,
  contextLabel = SITE_CONFIG.gbpLocation,
  id = "reviews"
}) {
  const [page, setPage] = useState(0);
  const [expandedIds, setExpandedIds] = useState({});

  const list = Array.isArray(reviews)
    ? reviews.filter((item) => item && item.quote && item.author)
    : [];

  if (list.length === 0) {
    return null;
  }

  const perPage = 3;
  const totalPages = Math.max(1, Math.ceil(list.length / perPage));
  const safePage = Math.min(page, totalPages - 1);
  const start = safePage * perPage;
  const visibleReviews = list.slice(start, start + perPage);

  const toggleExpand = (key) => {
    setExpandedIds((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="py-12 sm:py-14 bg-slate-50 border-t border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E4976]">
              <span>{contextLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-amber-800">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span>5.0 Verified Google Rating</span>
              </span>
            </div>
            <h2
              id={`${id}-heading`}
              className="text-xl sm:text-2xl font-extrabold text-[#1E4976] tracking-tight"
            >
              {heading}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {subheading}
            </p>
          </div>

          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-xl bg-white border border-slate-300 px-3.5 py-2 text-xs font-bold text-[#1E4976] hover:border-[#1E4976] transition-colors shrink-0"
          >
            <span>Google Reviews</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {visibleReviews.map((item, idx) => {
            const key = `${item.author}-${start + idx}`;
            const isExpanded = Boolean(expandedIds[key]);
            const isLong = item.quote.length > 165;

            return (
              <article
                key={key}
                className="rounded-2xl bg-white border border-slate-200/90 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5 text-amber-500"
                      aria-label={`${item.rating ?? 5} out of 5 stars`}
                    
                      role="img">
                      {Array.from({ length: item.rating ?? 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-3.5 h-3.5 fill-amber-500 text-amber-500"
                        
                          aria-hidden="true"/>
                      ))}
                    </div>
                    {item.routeTag && (
                      <span className="text-[11px] font-semibold text-slate-700 bg-slate-200/80 px-2 py-0.5 rounded-full">
                        {item.routeTag}
                      </span>
                    )}
                  </div>

                  <p
                    className={`text-xs sm:text-sm text-slate-700 leading-relaxed ${
                      !isExpanded && isLong ? "line-clamp-4" : ""
                    }`}
                  >
                    &ldquo;{item.quote}&rdquo;
                  </p>

                  {isLong && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(key)}
                      className="text-xs font-bold text-[#1E4976] hover:underline"
                    >
                      {isExpanded ? "Show less" : "Read more"}
                    </button>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900">{item.author}</span>
                  <span className="text-slate-600">Verified Client</span>
                </div>
              </article>
            );
          })}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-semibold text-slate-500">
              Page {safePage + 1} of {totalPages}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
                aria-label="Previous reviews"
                className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-[#1E4976] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setPage((p) => (p + 1) % totalPages)}
                aria-label="Next reviews"
                className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-[#1E4976] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
