"use client";

import { useState } from "react";
import { MapPin, PhoneCall, MessageCircle, ArrowRight, ArrowLeftRight, CheckCircle2 } from "lucide-react";

const PHONE_DISPLAY = process.env.NEXT_PUBLIC_PHONE_DISPLAY || "0113 769 913";
const PHONE_TEL = "tel:+254113769913";

export default function HeroWithFloatingQuote({
  badgeText = "To & From Naivasha | Anywhere in Kenya",
  title,
  subtitle,
  heroImage = "/Images/Swift Movers Hero Image.webp",
  heroAlt = "Swift Relocation Movers fleet and relocation team",
  initialPickup = "",
  initialDropoff = "",
  initialHouseType = "2 Bedroom Apartment",
  initialMoveCategory = "cross_country",
  fullFormAnchor = "#quote-form",
  headingTag = "h1",
}) {
  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [houseType, setHouseType] = useState(initialHouseType);
  const [pickup, setPickup] = useState(initialPickup);
  const [dropoff, setDropoff] = useState(initialDropoff);
  const [moveDate, setMoveDate] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedRef, setSubmittedRef] = useState("");

  const whatsappUrl =
    "https://wa.me/254113769913?text=" +
    encodeURIComponent(
      `Hello Swift Relocation Movers, I need a moving quote.\nName: ${fullName || "-"}\nPhone: ${phone || "-"}\nHouse Type: ${houseType}\nRoute: ${pickup || "Pickup Location="} to ${dropoff || "Drop-off Location="}\nDate: ${moveDate || "Flexible"}`
    );

  function handleSwapLocations() {
    const prevPickup = pickup;
    setPickup(dropoff);
    setDropoff(prevPickup);
  }

  function handleNext(e) {
    e.preventDefault();
    setErrorMsg("");
    if (!fullName.trim() || !phone.trim()) {
      setErrorMsg("Please enter your name and phone/WhatsApp number.");
      return;
    }
    setStep(2);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");
    if (!fullName.trim() || !phone.trim()) {
      setStep(1);
      setErrorMsg("Please enter your name and phone/WhatsApp number.");
      return;
    }

    const cleanPickup = pickup.trim() || "To be confirmed";
    const cleanDropoff = dropoff.trim() || "To be confirmed";
    const bothNaivasha =
      cleanPickup.toLowerCase().includes("naivasha") &&
      cleanDropoff.toLowerCase().includes("naivasha");

    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          houseType,
          pickupLocation: cleanPickup,
          dropoffLocation: cleanDropoff,
          moveDate: moveDate || undefined,
          moveCategory: bothNaivasha ? "local_naivasha" : initialMoveCategory,
          source: "hero_floating_quick_quote"
        })
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error || "Could not submit inquiry. Please call or WhatsApp 0113 769 913.");
      } else {
        setSubmittedRef(data.referenceCode || "SWF-READY");
      }
    } catch {
      setErrorMsg("Network error submitting quote. You can send directly on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }
  const Heading = headingTag === "h2" ? "h2" : "h1";

  return (
    <section className="relative pb-24 sm:pb-20">
      <div className="relative min-h-[430px] sm:min-h-[480px] w-full overflow-hidden bg-[#163759] text-white flex items-center">
        <img
          src={encodeURI(heroImage)}
          alt={heroAlt}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-65"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0e2238]/90 via-[#163759]/75 to-[#163759]/40"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 pt-10 pb-28 sm:pb-24">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FDB913]/60 bg-[#122d49]/90 px-3 py-1 text-xs font-semibold text-[#FDB913]">
            <MapPin className="h-3.5 w-3.5" />
            {badgeText}
          </div>
          <Heading className="mt-3 text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight max-w-3xl leading-tight drop-shadow-xs">
            {title}
          </Heading>

          <p className="mt-3 text-sm sm:text-base text-slate-100 max-w-2xl leading-relaxed">
            {subtitle}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs font-semibold">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 px-3.5 py-1.5 text-white transition-colors shadow-xs"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp {PHONE_DISPLAY}
            </a>
            <a
              href={PHONE_TEL}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#122d49]/75 hover:bg-[#122d49] px-3.5 py-1.5 text-white transition-colors"
            >
              <PhoneCall className="h-3.5 w-3.5 text-[#FDB913]" />
              Call {PHONE_DISPLAY}
            </a>
            <a
              href={fullFormAnchor}
              className="inline-flex items-center gap-1 rounded-full border border-[#FDB913]/50 bg-[#122d49]/85 hover:bg-[#122d49] px-3.5 py-1.5 text-[#FDB913] transition-colors"
            >
              Full Moving Details "
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6 -mt-20 sm:-mt-16">
        <div className="rounded-2xl border border-slate-200/90 bg-white/98 backdrop-blur p-4 sm:p-5 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#1E4976]">
              <span className="inline-flex items-center rounded-md bg-[#1E4976]/10 px-2 py-0.5 text-[11px] font-bold text-[#1E4976]">
                STEP {step} OF 2
              </span>
              <span>
                Quick Get a Quote - {step === 1 ? "Your Contact & House Type" : "Pickup, Drop-Off & Date"}
              </span>
            </div>

            <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-500">
              <button
                type="button"
                onClick={() => setStep(1)}
                className={step === 1 ? "text-[#F7941D] font-bold cursor-pointer" : "hover:text-[#1E4976] cursor-pointer"}
              >
                1. Basics
              </button>
              <span></span>
              <button
                type="button"
                onClick={() => setStep(2)}
                className={step === 2 ? "text-[#F7941D] font-bold cursor-pointer" : "hover:text-[#1E4976] cursor-pointer"}
              >
                2. Route &amp; Date
              </button>
            </div>
          </div>

          {submittedRef ? (
            <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-extrabold text-[#1E4976]">
                    Quote Request Logged " Ref: {submittedRef}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Our team will follow up on {phone}, or you can message us on WhatsApp right away.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Send on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef("");
                    setStep(1);
                  }}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  New Quote
                </button>
              </div>
            </div>
          ) : step === 1 ? (
            <form onSubmit={handleNext} className="pt-3.5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-3">
                <label className="block text-[11px] font-bold uppercase tracking-wide text-slate-600 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Jane Wanjiku"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#1E4976] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="block text-[11px] font-bold uppercase tracking-wide text-slate-600 mb-1">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 0712 345 678"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#1E4976] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="hero-house-type" className="block text-[11px] font-bold uppercase tracking-wide text-slate-600 mb-1">
                  House / Space Type
                </label>
                <select
                  id="hero-house-type"
                  name="houseType"
                  aria-label="House / Space Type"
                  value={houseType}
                  onChange={(e) => setHouseType(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#1E4976] focus:outline-none"
                >
                  <option value="Bedsitter / Studio">Bedsitter / Studio</option>
                  <option value="1 Bedroom House">1 Bedroom House</option>
                  <option value="2 Bedroom Apartment">2 Bedroom Apartment</option>
                  <option value="3 Bedroom House">3 Bedroom House</option>
                  <option value="4+ Bedroom / Maisonette">4+ Bedroom / Maisonette</option>
                  <option value="Office / Commercial">Office / Commercial</option>
                </select>
              </div>

              <div className="sm:col-span-3">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#B45309] hover:bg-[#92400E] px-4 py-2.5 text-sm font-bold text-white transition-colors cursor-pointer"
                >
                  <span>Next: Route &amp; Date</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="pt-3.5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-3">
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-[11px] font-bold uppercase tracking-wide text-slate-600">
                    Moving From (Pickup)
                  </label>
                  <button
                    type="button"
                    onClick={handleSwapLocations}
                    className="inline-flex items-center gap-1 text-[10px] font-bold text-[#1E4976] hover:text-[#F7941D] cursor-pointer"
                    title="Swap pickup and drop-off locations"
                  >
                    <ArrowLeftRight className="h-3 w-3" />
                    Swap
                  </button>
                </div>
                <input
                  type="text"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  placeholder="e.g. Nairobi, Nakuru, or Naivasha"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#1E4976] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="block text-[11px] font-bold uppercase tracking-wide text-slate-600 mb-1">
                  Moving To (Drop-Off)
                </label>
                <input
                  type="text"
                  value={dropoff}
                  onChange={(e) => setDropoff(e.target.value)}
                  placeholder="e.g. Naivasha or Any Town in Kenya"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#1E4976] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold uppercase tracking-wide text-slate-600 mb-1">
                  Move Date
                </label>
                <input
                  type="date"
                  value={moveDate}
                  onChange={(e) => setMoveDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#1E4976] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-4 flex items-center gap-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1E4976] hover:bg-[#163759] disabled:opacity-60 px-4 py-2.5 text-sm font-bold text-white transition-colors cursor-pointer"
                >
                  <span>{submitting ? "Sending..." : "Get Free Quote"}</span>
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3 py-2.5 text-xs font-bold text-white transition-colors"
                  title="Send via WhatsApp"
                >
                  WhatsApp
                </a>
              </div>
            </form>
          )}

          {errorMsg && (
            <p className="mt-2.5 text-xs font-semibold text-red-600">{errorMsg}</p>
          )}
        </div>
      </div>
    </section>
  );
}