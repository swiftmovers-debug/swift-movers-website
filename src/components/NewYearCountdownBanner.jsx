"use client";

import { useEffect, useState } from "react";
import { getBrandLogoSrc } from "@/lib/brandLogo";
import Link from "next/link";
import { Sparkles, X } from "lucide-react";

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

  useEffect(() => {
    setState(getCountdownParts(Date.now()));
    const timer = setInterval(() => {
      setState(getCountdownParts(Date.now()));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (dismissed || !state || state.mode === "hidden") return null;

  return (
    <div className="relative bg-[#1E4976] text-white border-b border-[#FDB913]/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-2.5 pr-10 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center text-xs sm:text-sm">
        {state.mode === "countdown" ? (
          <>
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#FDB913]">
              <img src={encodeURI(getBrandLogoSrc("dark"))} alt="Swift Movers 2027" className="h-5 w-5 rounded-sm object-contain shrink-0" />
              Countdown to 2027
            </span>
            <div
              className="flex items-center gap-1.5 font-mono font-bold tracking-wider"
              aria-label="Time remaining until New Year 2027"
            >
              <span className="rounded bg-white/15 px-1.5 py-0.5">{state.days}d</span>
              <span>:</span>
              <span className="rounded bg-white/15 px-1.5 py-0.5">{state.hours}h</span>
              <span>:</span>
              <span className="rounded bg-white/15 px-1.5 py-0.5">{state.minutes}m</span>
              <span>:</span>
              <span className="rounded bg-white/15 px-1.5 py-0.5 text-[#FDB913]">{state.seconds}s</span>
            </div>
            <Link
              href="/quote"
              className="font-semibold underline decoration-[#FDB913] underline-offset-4 hover:text-[#FDB913] transition-colors"
            >
              Lock in your early January move
            </Link>
          </>
        ) : (
          <div className="flex flex-wrap items-center justify-center gap-2 font-semibold">
            <Sparkles className="h-4 w-4 text-[#FDB913] shrink-0" />
            <span>Happy New Year 2027 from Swift Relocation Movers!</span>
            <Link
              href="/quote"
              className="text-[#FDB913] underline underline-offset-4 hover:text-white transition-colors"
            >
              Book your 2027 move
            </Link>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss New Year banner"
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-white/80 hover:bg-white/10 hover:text-white"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
