"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { getBrandLogoSrc } from "@/lib/brandLogo";

const TARGET_MS = new Date("2027-01-01T00:00:00+03:00").getTime();
const HIDE_AFTER_MS = new Date("2027-01-04T00:00:00+03:00").getTime();

function getCountdownParts(now) {
  if (now >= HIDE_AFTER_MS) return { mode: "hidden" };
  const diff = TARGET_MS - now;
  if (diff <= 0) return { mode: "celebrate" };

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    mode: "countdown",
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
}

export default function NewYearCountdownBanner() {
  const [dismissed, setDismissed] = useState(false);
  const [state, setState] = useState(null);
  const [badgeVisible, setBadgeVisible] = useState(true);

  useEffect(() => {
    setState(getCountdownParts(Date.now()));
    const timer = setInterval(() => {
      setState(getCountdownParts(Date.now()));
    }, 1000);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setBadgeVisible(false);
      return () => clearInterval(timer);
    }

    // Roll in (~1.05s), reveal countdown, then hand off to the navbar logo and retire the banner badge
    const hideTimer = setTimeout(() => {
      setBadgeVisible(false);
    }, 1550);

    return () => {
      clearInterval(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (dismissed || (state && state.mode === "hidden")) return null;

  const logoSrc = encodeURI(getBrandLogoSrc("dark"));

  return (
    <div className="relative overflow-hidden bg-[#1E4976] text-white border-b border-[#FDB913]/40">
      <style>{`
        @keyframes swfRollIn {
          0% {
            opacity: 0;
            transform: translate3d(-110px, 0, 0) rotate(-720deg);
          }
          18% {
            opacity: 1;
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
        }

        @keyframes swfSlideSettle {
          0% {
            opacity: 0;
            transform: translate3d(-18px, 0, 0);
          }
          35% {
            opacity: 0;
            transform: translate3d(-18px, 0, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        .swf-roll-badge {
          will-change: transform, opacity;
          animation: swfRollIn 1050ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .swf-countdown-settle {
          will-change: transform, opacity;
          animation: swfSlideSettle 1150ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .swf-roll-badge,
          .swf-countdown-settle {
            animation: none;
            transform: none;
            opacity: 1;
          }
        }
      `}</style>

      <div className="mx-auto max-w-6xl min-h-[44px] px-4 sm:px-6 py-2 pr-10 flex items-center justify-center gap-2.5 sm:gap-3.5 text-center text-xs sm:text-sm">
        <span
          aria-hidden="true"
          className={`inline-flex shrink-0 items-center justify-center overflow-hidden transition-all duration-500 ease-out ${
            badgeVisible
              ? "swf-roll-badge w-7 opacity-100 scale-100 mr-0.5"
              : "w-0 opacity-0 scale-50 -translate-x-3 pointer-events-none"
          }`}
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0c1d30] ring-1 ring-[#FDB913]/70 shadow-sm overflow-hidden">
            <img
              src={logoSrc}
              alt="Swift Relocation Movers Logo"
              className="h-full w-full object-cover scale-110"
            />
          </span>
        </span>

        <div className="swf-countdown-settle flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {!state ? (
            <span className="whitespace-nowrap font-semibold text-[#FDB913]">
              Countdown to 2027
            </span>
          ) : state.mode === "countdown" ? (
            <>
              <span className="whitespace-nowrap font-semibold text-[#FDB913]">
                Countdown to 2027
              </span>
              <div
                className="flex items-center gap-1 font-mono font-bold tracking-wider whitespace-nowrap tabular-nums"
                aria-label="Time remaining until New Year 2027"
              >
                <span className="rounded bg-white/15 px-1.5 py-0.5">{state.days}d</span>
                <span>:</span>
                <span className="rounded bg-white/15 px-1.5 py-0.5">{state.hours}h</span>
                <span>:</span>
                <span className="rounded bg-white/15 px-1.5 py-0.5">{state.minutes}m</span>
                <span>:</span>
                <span className="rounded bg-white/15 px-1.5 py-0.5 text-[#FDB913]">
                  {state.seconds}s
                </span>
              </div>
              <Link
                href="/contact"
                className="whitespace-nowrap font-semibold underline decoration-[#FDB913] underline-offset-4 hover:text-[#FDB913] transition-colors"
              >
                Lock in your early January move
              </Link>
            </>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-2 font-semibold whitespace-nowrap">
              <span>Happy New Year 2027 from Swift Relocation Movers!</span>
              <Link
                href="/contact"
                className="text-[#FDB913] underline underline-offset-4 hover:text-white transition-colors"
              >
                Book your 2027 move
              </Link>
            </div>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss New Year banner"
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-white/80 hover:bg-white/10 hover:text-white transition-colors"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
