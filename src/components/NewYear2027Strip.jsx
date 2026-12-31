"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { isNewYearSeason } from "@/lib/brandLogo";
import NewYearFireworks from "@/components/NewYearFireworks";

const JANUARY_SLOTS = [
  { window: "Jan 1-3", status: "Limited / On Request", tone: "bg-amber-400/15 text-[#FDB913] ring-amber-300/30" },
  { window: "Jan 4-10", status: "3 Truck Slots Open", tone: "bg-emerald-500/15 text-emerald-200 ring-emerald-300/30" },
  { window: "Mid-to-Late Jan", status: "Booking Now", tone: "bg-white/10 text-slate-100 ring-white/20" },
];

export default function NewYear2027Strip({
  quoteHref = "/contact#contact-quote-form",
  showSlots = true,
  compact = false,
  fireworks = false,
}) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(isNewYearSeason(Date.now()));
  }, []);

  if (!active) return null;

  return (
    <>
      {fireworks && <NewYearFireworks />}
      <section
        aria-label="2027 New Year Thank You and Dispatch Availability"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="rounded-2xl border border-[#FDB913]/35 bg-[#0c1d30] text-white shadow-lg ring-1 ring-white/10">
          <div
            className={`flex flex-col gap-4 ${
              compact ? "p-4 sm:p-5" : "p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between"
            }`}
          >
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FDB913]">
                Swift Relocation Movers &middot; 2027 Dispatch Notice
              </p>
              <h2 className="text-base font-extrabold tracking-tight text-white sm:text-lg">
                Thank you for moving with us in 2026 &mdash; welcome to 2027.
              </h2>
              <p className="text-xs text-slate-200 sm:text-sm">
                Quotes &amp; WhatsApp open Jan 1 &middot; First 2027 dispatches roll out Jan 2
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={quoteHref}
                className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#FDB913] px-4 py-2 text-xs font-extrabold text-[#0c1d30] transition hover:bg-[#eab308]"
              >
                Lock in your January move
              </Link>
            </div>
          </div>

          {showSlots && (
            <div className="border-t border-white/10 px-5 py-3.5 sm:px-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  January 2027 Moving Slots
                </span>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-2.5">
                  {JANUARY_SLOTS.map((slot) => (
                    <div
                      key={slot.window}
                      className={`flex items-center justify-between gap-3 rounded-xl px-3 py-1.5 text-xs ring-1 ${slot.tone}`}
                    >
                      <span className="font-bold">{slot.window}</span>
                      <span className="font-medium opacity-95">{slot.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
