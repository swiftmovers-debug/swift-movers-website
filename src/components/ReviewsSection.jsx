"use client";

import { useRef, useState } from "react";
import { Quote, Star, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/routesData";

export const GOOGLE_REVIEWS_URL = "https://share.google/kDCyvxSGNqBlxgIYr";

export const VERIFIED_GMB_REVIEWS = [
  {
    author: "Dr Wealth",
    rating: 5,
    quote:
      "Thank so much Swift Movers in Naivasha for taking away my moving stress. Swift Movers collected my keys, wrapped my seats, boxed and packed every house hold item in my One Bedroom, loaded to their Truck and moved my Items from Naivasha to Fedha, Nairobi. They arranged my house, fitted my curtains and spread my bed. I can't thank you enough Madam Aisha and Swift movers at large. They called to update me during transportation period too. All this happened while I was away. After work I just moved into the new house as if nothing had changed. I recommend Swift movers and the iron lady, Madam Aisha. Thank you so much."
  },
  {
    author: "Patrick Chege",
    rating: 5,
    quote:
      "Thank you Swift Movers for making my relocation from Naivasha to Eldoret convenient and stress free. You are the real deal bwana... You came packed my household items carefully, wrapped furnitures and loaded the lorry and safely transported them. You showcased professionalism from the moment I contacted you to confirmation of my booking and the D-Day... The interesting part you left my bed well spread and curtains placed. Kudos good job done asanteni sana...Customer service was really great I felt the load of moving lifted and being carried by you... Thank you will surely recommend you..."
  },
  {
    author: "Digifyme Tech",
    rating: 5,
    quote:
      "Swift Movers Naivasha genuinely saved me. Another company had let me down last minute, and I was panicking on my deadline day with a deposit on the line. I reached out to Swift Movers and they squeezed me in despite their tight schedule.They arrived by 6am and had me packed and on the road to Nairobi within two hours. Everything was handled with so much care — my furniture was well wrapped and packaged, nothing shifted or broke during the whole trip. The team was friendly, professional, and honestly took all the stress off my hands. They even helped arrange things at my new place before they left.If you're relocating in or out of Naivasha, I highly recommend this team. Affordable, reliable, and they treat your things like their own. Couldn't have asked for a smoother move."
  },
  {
    author: "Dennotruevillus Kirui",
    rating: 5,
    quote:
      "Just a short move but an emotional one — I was leaving my childhood home in Naivasha moving to Nakuru. The Swift Movers team was gentle, understanding, and patient. They took time to listen, labeled all the boxes properly, and handled sentimental items like photo frames and books with such kindness. I genuinely felt supported during the whole process."
  },
  {
    author: "James Amani",
    rating: 5,
    quote:
      "I Moved on April 5, 2024I was really anxious about relocating my home from Naivasha to Kisumu, especially with my glass furnitures and vintage piano. But Swift Movers came through in the best way possible. They arrived on time at 6:30 AM, packed everything with care, and updated me constantly throughout the journey. By 9 PM, everything was intact. I didn’t even have to lift a finger. Highly recommend them!"
  },
  {
    author: "Samuel Gitonga",
    rating: 5,
    quote:
      "I honestly can’t thank them enough. I had to move from Naivasha to Machakos on very short notice, and they completely took the stress off my shoulders. I simply handed them the keys and a list of what needed to be moved — and they handled everything with such care. They wrapped all my fragile antiques so well. I’d 100% recommend them to anyone looking for a smooth, worry-free move.Swift mover Naivasha"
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
        ratingValue: item.rating ?? 5,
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
    const idx = Math.round((track.scrollLeft - track.offsetLeft) / cardWidth);
    const clamped = Math.max(0, Math.min(verifiedReviews.length - 1, idx));
    if (clamped !== activeIndex) {
      setActiveIndex(clamped);
    }
  };

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="py-14 sm:py-16 bg-[#F8FAFC] border-t border-slate-200/70"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema).replace(/</g, "\\u003c") }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#22507A] mb-1">
              {contextLabel}
            </p>
            <h2
              id={`${id}-heading`}
              className="text-2xl sm:text-3xl font-bold text-[#0F2942]"
            >
              {heading}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-2xl">
              {subheading}
            </p>
          </div>
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-sm font-semibold text-[#0F2942] hover:border-[#FF9A3C] hover:text-[#FF9A3C] transition-colors shadow-2xs"
          >
            <span>View on Google</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="relative">
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 no-scrollbar"
          >
            {verifiedReviews.map((item, index) => (
              <article
                key={`${item.author}-${index}`}
                className="snap-start shrink-0 w-[88%] sm:w-[48%] lg:w-[32%] bg-white rounded-xl border border-slate-200/90 p-5 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div
                      className="flex items-center gap-0.5 text-[#FF9A3C]"
                      aria-label={`${item.rating ?? 5} out of 5 stars`}
                    >
                      {Array.from({ length: item.rating ?? 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-4 h-4 fill-[#FF9A3C] text-[#FF9A3C]"
                        />
                      ))}
                    </div>
                    <Quote className="w-4 h-4 text-slate-300" />
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#0F2942]">
                    {item.author}
                  </span>
                  <span className="text-xs text-slate-400">Google Review</span>
                </div>
              </article>
            ))}
          </div>

          {verifiedReviews.length > 1 && (
            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center gap-1.5">
                {verifiedReviews.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Go to review ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeIndex
                        ? "w-6 bg-[#FF9A3C]"
                        : "w-2 bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeIndex - 1)}
                  aria-label="Previous review"
                  className="p-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-[#22507A] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeIndex + 1)}
                  aria-label="Next review"
                  className="p-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-[#22507A] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
