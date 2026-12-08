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
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    const handleOpenEvent = () => setQuoteOpen(true);
    const handleHashChange = () => {
      if (window.location.hash === "#quick-quote=" || window.location.hash === "#detailed-quote=" || window.location.hash === "#hero-quote-form") {
        setQuoteOpen(true);
      }
    };
    const handleDocumentClick = (event) => {
      const target = event.target instanceof Element ? event.target.closest("a, button") : null;
      if (!target) return;
      const href = target.getAttribute("href=") || "";
      const labelText = (target.textContent || "").trim().toLowerCase();
      if (
        href.endsWith("#quick-quote") ||
        href.endsWith("#detailed-quote") ||
        href.endsWith("#hero-quote-form") ||
        labelText === "get free quote" ||
        labelText === "quick quote"
      ) {
        event.preventDefault();
        setQuoteOpen(true);
      }
    };

    window.addEventListener("swift:open-quote", handleOpenEvent);
    window.addEventListener("hashchange", handleHashChange);
    document.addEventListener("click", handleDocumentClick);

    return () => {
      window.removeEventListener("swift:open-quote", handleOpenEvent);
      window.removeEventListener("hashchange", handleHashChange);
      document.removeEventListener("click", handleDocumentClick);
    };
  }, []);

  useEffect(() => {
    if (!quoteOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setQuoteOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [quoteOpen]);

  return (
    <>
      {/* Mobile Sticky Contact & Quote Bar */}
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
          onClick={() => setQuoteOpen(true)}
          aria-expanded={quoteOpen}
          aria-controls="quote-popup-modal"
          className="flex min-h-[44px] items-center justify-center gap-1 rounded-xl bg-[#F7941D] px-2 py-2 text-xs font-bold text-white cursor-pointer"
        >
          <FileText className="h-3.5 w-3.5 shrink-0" />
          <span>Quote</span>
        </button>
      </div>

      {/* Pop-Up Quote Modal (Desktop & Mobile) */}
      {quoteOpen && (
        <div
          id="quote-popup-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Request a Free Moving or Transport Quote"
          onClick={(e) => {
            if (e.target === e.currentTarget) setQuoteOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/65 backdrop-blur-xs p-0 sm:p-4"
        >
          <div className="w-full max-w-xl max-h-[92svh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-white p-4 sm:p-6 shadow-2xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
                  Free Quote - {PHONE_DISPLAY}
                </p>
                <p className="text-base font-extrabold text-[#1E4976]">
                  Swift Relocation Movers
                </p>
              </div>
              <button
                type="button"
                onClick={() => setQuoteOpen(false)}
                aria-label="Close quote modal"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <InquiryForm compact id="modal-quote-form" />
          </div>
        </div>
      )}
    </>
  );
}