"use client";

import { useEffect, useState } from "react";
import { PhoneCall, MessageCircle, FileText, X } from "lucide-react";
import InquiryForm from "@/components/InquiryForm";

const PHONE_DISPLAY = process.env.NEXT_PUBLIC_PHONE_DISPLAY || "0113 769 913";
const PHONE_TEL = "tel:+254113769913";
const WHATSAPP_LINK =
  "https://wa.me/254113769913?text=" +
  encodeURIComponent(
    "Hello Swift Relocation Movers (swiftmovers.co.ke), I would like a quote for moving or transport."
  );

export default function QuickQuoteDock() {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileDrawerOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileDrawerOpen]);

  return (
    <>
      {/* Desktop Sticky Right Rail & In-Page Form */}
      <div className="lg:sticky lg:top-22">
        <InquiryForm compact id="homepage-quote-form" />
      </div>

      {/* Mobile Sticky Bottom Action Bar: Call + WhatsApp + Instant Quote Drawer */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur px-2.5 py-2 grid grid-cols-3 gap-2 shadow-lg">
        <a
          href={PHONE_TEL}
          className="flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-[#1E4976]/25 bg-[#1E4976]/5 px-2 py-2 text-xs font-bold text-[#1E4976]"
        >
          <PhoneCall className="h-3.5 w-3.5 text-[#b45309] shrink-0" />
          <span>Call</span>
        </a>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-1 rounded-xl bg-[#16A34A] px-2 py-2 text-xs font-bold text-white"
        >
          <MessageCircle className="h-3.5 w-3.5 shrink-0" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(true)}
          aria-expanded={mobileDrawerOpen}
          aria-controls="mobile-quote-sheet"
          className="flex min-h-[44px] items-center justify-center gap-1 rounded-xl bg-[#F7941D] px-2 py-2 text-xs font-bold text-white cursor-pointer"
        >
          <FileText className="h-3.5 w-3.5 shrink-0" />
          <span>Quick Quote</span>
        </button>
      </div>

      {/* Mobile Slide-Up Quote Sheet */}
      {mobileDrawerOpen && (
        <div
          id="mobile-quote-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Quick Moving Quote Form"
          className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end bg-slate-950/60 backdrop-blur-xs"
        >
          <div className="max-h-[90svh] overflow-y-auto rounded-t-2xl bg-white p-4 shadow-2xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
                  Fast Free Quote • {PHONE_DISPLAY}
                </p>
                <p className="text-sm font-extrabold text-[#1E4976]">
                  Swift Relocation Movers
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close quote form"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <InquiryForm compact id="mobile-sheet-quote-form" />
          </div>
        </div>
      )}
    </>
  );
}