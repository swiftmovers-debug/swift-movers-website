"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, ShieldCheck } from "lucide-react";

const SLIDES = [
  {
    src: "/Images/Swift Movers Team Unloading a Truck.webp",
    title: "Careful Unloading & Placement",
    caption: "Uniformed movers handle every piece from the truck into your rooms with care."
  },
  {
    src: "/Images/Swift Movers Packaging.webp",
    title: "Protective Wrapping & Boxing",
    caption: "Extra care for glass tables, TVs, mattresses, and delicate household items."
  },
  {
    src: "/Images/Swift Movers Team Loading Lorry.webp",
    title: "Balanced Truck Loading",
    caption: "Items are packed and arranged securely to prevent shifting on local or long-distance trips."
  },
  {
    src: "/Images/Swift Movers Team Naivasha.webp",
    title: "Naivasha & Cross-Country Dispatch",
    caption: "Reliable moving support across Naivasha and major routes throughout Kenya."
  }
];

export default function MoveSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  function handlePrev() {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  }

  const currentSlide = SLIDES[activeIndex];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-lg overflow-hidden flex flex-col justify-between h-full">
      <div>
        <div className="relative h-64 sm:h-80 lg:h-[360px] w-full overflow-hidden bg-[#163759]">
          <img
            src={currentSlide.src}
            alt={currentSlide.title}
            className="h-full w-full object-cover transition-all duration-500"
          />

          <div
            className="absolute inset-0 bg-gradient-to-t from-[#122d49]/80 via-transparent to-transparent"
            aria-hidden="true"
          />

          {/* Manual Prev / Next Controls */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#1E4976] shadow-md hover:bg-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#1E4976] shadow-md hover:bg-white transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* Slide Dots + Pause/Play */}
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {SLIDES.map((slide, idx) => (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View slide ${idx + 1}: ${slide.title}`}
                                    className="h-6 min-w-6 px-1 inline-flex items-center justify-center cursor-pointer"
                >
                  <span
                    className={`block h-2 rounded-full transition-all ${
                      idx === activeIndex ? "w-6 bg-[#F7941D]" : "w-2 bg-white/70 hover:bg-white"
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
              className="inline-flex items-center gap-1 rounded-full bg-[#122d49]/75 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#122d49] transition-colors cursor-pointer"
            >
              {paused ? <Play className="h-3 w-3 text-[#FDB913]" /> : <Pause className="h-3 w-3 text-[#FDB913]" />}
              <span>{paused ? "Paused" : "Auto"}</span>
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-2">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B45309]">
            
          </p>
          <p className="text-lg sm:text-xl font-extrabold text-[#1E4976]">
            {currentSlide.title}
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            {currentSlide.caption}
          </p>
        </div>
      </div>

      <div className="mx-5 sm:mx-6 mb-5 sm:mb-6 rounded-xl border border-[#1E4976]/15 bg-slate-50 px-4 py-3 flex items-center gap-2.5 text-xs text-slate-700">
        <ShieldCheck className="h-4 w-4 text-[#1E4976] shrink-0" />
        <span>
          Direct support on <strong className="text-[#1E4976]">0113 769 913</strong> — no hidden surprises.
        </span>
      </div>
    </div>
  );
}
