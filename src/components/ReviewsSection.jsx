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