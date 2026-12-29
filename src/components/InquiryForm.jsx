"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Loader2,
  MapPin,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
  Truck,
  User
} from "lucide-react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "254113769913";

const MOVE_TYPES = [
  "Home Relocation",
  "Office / Commercial Relocation",
  "Packing & Moving Only",
  "Partial / Selected Items Move"
];

const HOUSE_TYPES = [
  "Bedsitter / Studio",
  "1 Bedroom Apartment",
  "2 Bedroom Apartment",
  "3 Bedroom Apartment",
  "4+ Bedroom / Mansionette / Own Compound",
  "Office / Commercial Space",
  "Single / Selected Items"
];

const FLOOR_OPTIONS = [
  "Ground Floor / Own Compound",
  "1st Floor",
  "2nd Floor",
  "3rd Floor",
  "4th Floor",
  "5th Floor or Higher",
  "Apartment with Working Lift / Elevator"
];

const CHECKLIST_TABS = [
  {
    id: "seating",
    label: "Seating & Glass",
    items: [
      "1-Seater Sofa",
      "2-Seater Sofa",
      "3-Seater Sofa",
      "5-Seater Sofa Set",
      "7-Seater Sofa Set",
      "Glass Table / Dining Set"
    ]
  },
  {
    id: "appliances",
    label: "Kitchen & Laundry",
    items: [
      "Fridge",
      "Washing Machine",
      "Dishwasher",
      "Cooker / Oven",
      "Deep Freezer",
      "Water Dispenser"
    ]
  },
  {
    id: "storage",
    label: "Storage & Office",
    items: [
      "Wardrobe / Chest of Drawers",
      "Office Desks / Chairs"
    ]
  }
];

function formatKenyanPhoneForClient(rawPhone) {
  if (typeof rawPhone !== "string") return null;
  if (/[\u0000-\u001F\u007F]/.test(rawPhone)) return null;
  const trimmed = rawPhone.trim();
  if (!trimmed || trimmed.length > 25) return null;
  if (!/^\+?[\d\s()-]+$/.test(trimmed)) return null;
  if (trimmed.indexOf("+") > 0) return null;

  const digits = trimmed.replace(/\D/g, "");
  if (/^0([71]\d{8})$/.test(digits)) return `254${digits.slice(1)}`;
  if (/^254([71]\d{8})$/.test(digits)) return digits;
  return null;
}

const INITIAL_FORM = {
  fullName: "",
  phone: "",
  email: "",
  serviceType: "relocation",
  moveCategory: "local_naivasha",
  moveFocus: "Home Relocation",
  propertySize: "2 Bedroom Apartment",
  pickupLocation: "",
  pickupFloor: "Ground Floor / Own Compound",
  dropoffLocation: "",
  dropoffFloor: "Ground Floor / Own Compound",
  preferredDate: "",
  selectedItems: [],
  bedCount: "",
  tvSize: "",
  notes: "",
  companyWebsite: "" // Honeypot
};

export default function InquiryForm({
  compact = false,
  id,
  initialPickup = "",
  initialDropoff = "",
  initialMoveCategory = "local_naivasha"
}) {
  const isPackingOnly = initialMoveCategory === "packing_only" || form.moveCategory === "packing_only";
  const [form, setForm] = useState(() => ({
    ...INITIAL_FORM,
    pickupLocation: initialPickup || INITIAL_FORM.pickupLocation,
    dropoffLocation: initialDropoff || INITIAL_FORM.dropoffLocation,
    moveCategory: initialMoveCategory || INITIAL_FORM.moveCategory
  }));
  const [heroStep, setHeroStep] = useState(1);
  const [detailStep, setDetailStep] = useState(1);
  const [showChecklist, setShowChecklist] = useState(false);
  const [activeTab, setActiveTab] = useState("seating");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedRef, setSubmittedRef] = useState("");
  const [submittedSummary, setSubmittedSummary] = useState(null);
  const [copiedRef, setCopiedRef] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function toggleItem(item) {
    setForm((prev) => {
      const exists = prev.selectedItems.includes(item);
      return {
        ...prev,
        selectedItems: exists
          ? prev.selectedItems.filter((entry) => entry !== item)
          : [...prev.selectedItems, item]
      };
    });
  }

  function validateStepOne() {
    if (form.fullName.trim().length < 2) {
      setError("Please enter your name so we know who to address your quote to.");
      return false;
    }
    if (!formatKenyanPhoneForClient(form.phone)) {
      setError("Please enter a valid Kenyan mobile number (e.g. 0115 013 660 or +254115013660).");
      return false;
    }
    return true;
  }

  function validateStepTwo() {
    if (form.pickupLocation.trim().length < 2) {
      setError("Please enter where you are moving from (pickup location).");
      return false;
    }
    return true;
  }

  function handleHeroNext() {
    setError("");
    if (validateStepOne()) {
      setHeroStep(2);
    }
  }

  function handleDetailNext() {
    setError("");
    if (detailStep === 1 && validateStepOne()) {
      setDetailStep(2);
      return;
    }
    if (detailStep === 2 && validateStepTwo()) {
      setDetailStep(3);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (compact) {
      if (heroStep === 1) {
        handleHeroNext();
        return;
      }
      if (!validateStepOne() || !validateStepTwo()) {
        return;
      }
    } else {
      if (detailStep === 1) {
        handleDetailNext();
        return;
      }
      if (detailStep === 2) {
        handleDetailNext();
        return;
      }
      if (!validateStepOne() || !validateStepTwo()) {
        return;
      }
    }

    setSubmitting(true);

    const combinedNotes = [
      form.moveFocus ? `Move Type: ${form.moveFocus}` : null,
      form.notes ? form.notes.trim() : null
    ]
      .filter(Boolean)
      .join(" | ");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          serviceType: "relocation",
          notes: combinedNotes,
          sourcePage: typeof window !== "undefined" ? window.location.pathname : "/"
        })
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setError(
          data.error || "Could not submit your inquiry. Please check your details and try again."
        );
        setSubmitting(false);
        return;
      }

      setSubmittedRef(data.referenceCode);
      setSubmittedSummary({ ...form, notes: combinedNotes });
      setForm({
        ...INITIAL_FORM,
        pickupLocation: initialPickup || INITIAL_FORM.pickupLocation,
        dropoffLocation: initialDropoff || INITIAL_FORM.dropoffLocation,
        moveCategory: initialMoveCategory || INITIAL_FORM.moveCategory
      });
      setHeroStep(1);
      setDetailStep(1);
      setShowChecklist(false);
    } catch {
      setError("Network error while sending inquiry. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

    async function copyReferenceCode() {
    if (!submittedRef || typeof navigator === "undefined" || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(submittedRef);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      setCopiedRef(false);
    }
  }

  function buildWhatsAppUrl() {
    const summary = submittedSummary || form;
    const lines = [
      `Hello Swift Relocation Movers,`,
      submittedRef ? `Inquiry Ref: ${submittedRef}` : null,
      `Name: ${summary.fullName || "-"}`,
      `Phone: ${summary.phone || "-"}`,
      summary.moveFocus ? `Move Type: ${summary.moveFocus}` : "Service: Relocation",
      `Scope: ${summary.moveCategory}`,
      summary.propertySize ? `House / Space: ${summary.propertySize}` : null,
      `Pickup: ${summary.pickupLocation || "-"}${summary.pickupFloor ? ` (${summary.pickupFloor})` : ""}`,
      summary.dropoffLocation
        ? `Drop-off: ${summary.dropoffLocation}${summary.dropoffFloor ? ` (${summary.dropoffFloor})` : ""}`
        : null,
      summary.preferredDate ? `Move Date: ${summary.preferredDate}` : null,
      summary.bedCount ? `Beds: ${summary.bedCount}` : null,
      summary.tvSize ? `TV: ${summary.tvSize}` : null,
      summary.selectedItems?.length ? `Items: ${summary.selectedItems.join(", ")}` : null,
      summary.notes ? `Notes: ${summary.notes}` : null
    ].filter(Boolean);

    const cleanPhone = WHATSAPP_NUMBER.replace(/\D/g, "");
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  const optionalCount =
    form.selectedItems.length + (form.bedCount ? 1 : 0) + (form.tvSize ? 1 : 0);

  if (submittedRef) {
    return (
      <div
        id={id}
        className="rounded-2xl border-2 border-[#1E4976]/25 bg-white/95 backdrop-blur-md p-5 sm:p-7 shadow-2xl space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-[#F7941D]/20 p-2.5 text-[#b45309] shrink-0">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
                Relocation Inquiry Confirmed
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-0.5">
                <h3 className="text-base sm:text-lg font-extrabold text-[#1E4976]">
                  Ref: <span className="font-mono text-[#b45309]">{submittedRef}</span>    {submittedSummary?.fullName}
                </h3>
                <button
                  type="button"
                  onClick={copyReferenceCode}
                  className="inline-flex items-center rounded-md border border-slate-300 bg-slate-50 min-h-[44px] px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  {copiedRef ? "Copied!" : "Copy Ref"}
                </button>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 mt-1">
                We will call or WhatsApp you from <span className="font-bold text-[#1E4976]">0113 769 913</span> with your quote.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#15803D] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Now
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmittedRef("");
                setSubmittedSummary(null);
                setCopiedRef(false);
              }}
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              New Quote
            </button>
          </div>
        </div>

        <p className="text-xs text-slate-600 border-t border-slate-200/80 pt-3">
          Tap <span className="font-semibold text-slate-800=">WhatsApp Now</span> and hit <span className="font-semibold text-slate-800">Send</span> to share your pre-filled details  you can also attach photos or a short video of bulky items, stairs, or rooms in the chat for faster quote confirmation.
        </p>
      </div>
    );
  }

  /* Two-Step Bottom Bar Mode for Hero */
  if (compact) {
    return (
      <form
        id={id}
        onSubmit={handleSubmit}
        className="rounded-2xl border border-white/75 bg-white/82 hover:bg-white/90 backdrop-blur-md p-3.5 sm:p-4 shadow-2xl transition-colors space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#1E4976] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              <Truck className="h-3 w-3 text-[#FDB913]" />
              Step {heroStep} of 2
            </span>
            <span className="text-xs sm:text-sm font-extrabold text-[#1E4976]">
              {heroStep === 1 ? "Your Contact & House Type" : "Pickup, Destination & Floors"}
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-700">
            <button
              type="button"
              onClick={() => {
                setError("");
                setHeroStep(1);
              }}
              className={`cursor-pointer ${heroStep === 1 ? "font-extrabold text-[#b45309]" : "text-slate-600 hover:text-[#1E4976]"}`}
            >
              1. Basics
            </button>
            <span>  </span>
            <button
              type="button"
              onClick={handleHeroNext}
              className={`cursor-pointer ${heroStep === 2 ? "font-extrabold text-[#b45309]" : "text-slate-600 hover:text-[#1E4976]"}`}
            >
              2. Route &amp; Floors
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-rose-300 bg-rose-50/95 px-3 py-1.5 text-xs font-semibold text-rose-800">
            {error}
          </div>
        )}

        <div style={{ position: "fixed", left: "-9999px", top: 0, width: "1px", height: "1px", overflow: "hidden" }}>
          <label htmlFor={`${id || "hero"}-companyWebsite`}>Company Website</label>
          <input
            id={`${id || "hero"}-companyWebsite`}
            name="companyWebsite"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            tabIndex={-1}
            autoComplete="off"
            value={form.companyWebsite}
            onChange={handleChange}
          />
        </div>

        {heroStep === 1 ? (
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
            <div className="sm:col-span-3">
              <label htmlFor={`${id}-field-1`} className="block text-[11px] font-bold uppercase tracking-wider text-slate-800 mb-1">
                Full Name *
              </label>
              <input
                id={`${id}-field-1`}
                name="fullName"
                type="text"
                required
                placeholder="e.g. Jane Wanjiku"
                value={form.fullName}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white/95 px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#1E4976] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="sm:col-span-3">
              <label htmlFor={`${id}-field-2`} className="block text-[11px] font-bold uppercase tracking-wider text-slate-800 mb-1">
                Phone / WhatsApp *
              </label>
              <input
                id={`${id}-field-2`}
                name="phone"
                type="tel"
                required
                placeholder="e.g. 0115 013 660"
                value={form.phone}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white/95 px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#1E4976] focus:bg-white focus:outline-none"
                maxLength={25}
                />
            </div>

            <div className="sm:col-span-3">
              <label htmlFor={`${id}-property-size-compact`} className="block text-[11px] font-bold uppercase tracking-wider text-slate-800 mb-1">
                House / Space Type
              </label>
              <select
                name="propertySize"
                id={`${id}-property-size-compact`}
                value={form.propertySize}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white/95 px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-[#1E4976] focus:bg-white focus:outline-none"
              >
                {HOUSE_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-3">
              <button
                type="button"
                onClick={handleHeroNext}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#B45309] px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#e08212] transition-colors shadow-sm cursor-pointer"
              >
                <span>Next: Route &amp; Floors</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <div className="sm:col-span-4">
                <label htmlFor={`${id}-field-3`} className="block text-[11px] font-bold uppercase tracking-wider text-slate-800 mb-1">
                  Moving From (Pickup) *
                </label>
                <input
                  id={`${id}-field-3`}
                  name="pickupLocation"
                  type="text"
                  required
                  placeholder="e.g. Mirera, Naivasha"
                  value={form.pickupLocation}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 bg-white/95 px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#1E4976] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor={`${id}-field-4`} className="block text-[11px] font-bold uppercase tracking-wider text-slate-800 mb-1">
                  From Floor
                </label>
                <select
                  id={`${id}-field-4`}
                  name="pickupFloor"
                  value={form.pickupFloor}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 bg-white/95 px-2.5 py-2 text-xs text-slate-900 focus:border-[#1E4976] focus:bg-white focus:outline-none"
                >
                  {FLOOR_OPTIONS.map((floor) => (
                    <option key={floor} value={floor}>
                      {floor}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-4">
                <label htmlFor={`${id}-field-5`} className="block text-[11px] font-bold uppercase tracking-wider text-slate-800 mb-1">
                  Moving To (Destination)
                </label>
                <input
                  id={`${id}-field-5`}
                  name="dropoffLocation"
                  type="text"
                  placeholder="e.g. Lake View or Nairobi"
                  value={form.dropoffLocation}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 bg-white/95 px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#1E4976] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor={`${id}-field-6`} className="block text-[11px] font-bold uppercase tracking-wider text-slate-800 mb-1">
                  To Floor
                </label>
                <select
                  id={`${id}-field-6`}
                  name="dropoffFloor"
                  value={form.dropoffFloor}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 bg-white/95 px-2.5 py-2 text-xs text-slate-900 focus:border-[#1E4976] focus:bg-white focus:outline-none"
                >
                  {FLOOR_OPTIONS.map((floor) => (
                    <option key={floor} value={floor}>
                      {floor}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setHeroStep(1)}
                className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-300 bg-white/90 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </button>

              <p className="text-[11px] text-slate-700">
                Want item checklist?{" "}
                <a href="#detailed-quote" className="inline-flex items-center gap-0.5 font-extrabold text-[#1E4976] underline">
                  <Sparkles className="h-3 w-3 text-[#b45309]" />
                  Guided quote below
                </a>
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#B45309] px-5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-[#e08212] disabled:opacity-60 transition-colors shadow-sm cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Submit Quote
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </form>
    );
  }

  /* Customer-Centric Guided 3-Step Detailed Quote Mode */
  return (
    <form
      id={id}
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-lg space-y-6"
    >
      {/* Top Header & 3-Step Pill Bar */}
      <div className="space-y-4 border-b border-slate-100 pb-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7941D]/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#b45309]">
              <Sparkles className="h-3.5 w-3.5" />
              Guided Moving Planner
            </span>
            <h3 className="mt-2 text-xl sm:text-2xl font-extrabold text-[#1E4976]">
              Get a Tailored Moving Quote Without the Clutter
            </h3>
          </div>
          <span className="text-xs font-bold text-slate-600">
            Step {detailStep} of 3
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {[
            { num: 1, title: "1. You & House", icon: User },
            { num: 2, title: "2. Route & Items", icon: MapPin },
            { num: 3, title: "3. Notes & Send", icon: Send }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = detailStep === tab.num;
            const done = detailStep > tab.num;
            return (
              <button
                key={tab.num}
                type="button"
                onClick={() => {
                  setError("");
                  if (tab.num === 1) {
                    setDetailStep(1);
                  } else if (tab.num === 2 && validateStepOne()) {
                    setDetailStep(2);
                  } else if (tab.num === 3 && validateStepOne() && validateStepTwo()) {
                    setDetailStep(3);
                  }
                }}
                className={`min-h-[44px] flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? "border-[#1E4976] bg-[#1E4976] text-white"
                    : done
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{tab.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm font-semibold text-rose-800">
          {error}
        </div>
      )}

      {/* Hidden Honeypot Field */}
      <div style={{ position: "fixed", left: "-9999px", top: 0, width: "1px", height: "1px", overflow: "hidden" }}>
        <label htmlFor={`${id || "detailed"}-companyWebsite`}>Company Website</label>
        <input
          id={`${id || "detailed"}-companyWebsite`}
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          tabIndex={-1}
          autoComplete="off"
          value={form.companyWebsite}
          onChange={handleChange}
        />
      </div>

      {/* STEP 1: Friendly Contact & House Setup */}
      {detailStep === 1 && (
        <div className="space-y-5">
          <p className="text-sm text-slate-600">
            Let&apos;s start with your contact details and the type of space you are moving from.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={`${id}-field-7`} className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Your Full Name *
              </label>
              <input
                id={`${id}-field-7`}
                name="fullName"
                type="text"
                required
                placeholder="e.g. Jane Wanjiku"
                value={form.fullName}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-[#1E4976] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor={`${id}-field-8`} className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Phone or WhatsApp Number *
              </label>
              <input
                id={`${id}-field-8`}
                name="phone"
                type="tel"
                required
                placeholder="e.g. 0115 013 660"
                value={form.phone}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-[#1E4976] focus:outline-none"
                maxLength={25}
                />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={`${id}-property-size-full`} className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                House / Space Size
              </label>
              <select
                name="propertySize"
                id={`${id}-property-size-full`}
                value={form.propertySize}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-[#1E4976] focus:outline-none"
              >
                {HOUSE_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${id}-field-9`} className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                What Kind of Move Is This?
              </label>
              <select
                id={`${id}-field-9`}
                name="moveFocus"
                value={form.moveFocus}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-[#1E4976] focus:outline-none"
              >
                {MOVE_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between gap-4 border-t border-slate-100">
            <span className="text-xs text-slate-600">
              Takes less than a minute    next up is your route and floor levels.
            </span>
            <button
              type="button"
              onClick={handleDetailNext}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1E4976] px-6 py-3 text-sm font-bold text-white hover:bg-[#163759] transition-colors cursor-pointer"
            >
              <span>Continue to Route</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Pickup, Drop-off, Floors & Optional Tabbed Checklist */}
      {detailStep === 2 && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={`${id}-field-10`} className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Route Scope
              </label>
              <select
                id={`${id}-field-10`}
                name="moveCategory"
                value={form.moveCategory}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1E4976] focus:outline-none"
              >
                <option value="local_naivasha">Within Naivasha &amp; Environs</option>
                <option value="cross_country">Cross-Country (Nairobi, Nakuru, etc.)</option>
                <option value="commercial_office">Office / Commercial Route</option>
                  <option value="packing_only">Packing &amp; Wrapping Only</option>
                <option value="other">Other Route</option>
              </select>
            </div>

            <div>
              <label htmlFor={`${id}-field-11`} className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Preferred Moving Date (Optional)
              </label>
              <input
                id={`${id}-field-11`}
                name="preferredDate"
                type="date"
                value={form.preferredDate}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1E4976] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-7">
              <label htmlFor={`${id}-field-12`} className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Moving From (Pickup Location) *
              </label>
              <input
                id={`${id}-field-12`}
                name="pickupLocation"
                type="text"
                required
                placeholder="e.g. Mirera or Karagita, Naivasha"
                value={form.pickupLocation}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1E4976] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-5">
              <label htmlFor={`${id}-field-13`} className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Pickup Floor Level
              </label>
              <select
                id={`${id}-field-13`}
                name="pickupFloor"
                value={form.pickupFloor}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1E4976] focus:outline-none"
              >
                {FLOOR_OPTIONS.map((floor) => (
                  <option key={floor} value={floor}>
                    {floor}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-7">
              <label htmlFor={`${id}-field-14`} className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Moving To (Destination)
              </label>
              <input
                id={`${id}-field-14`}
                name="dropoffLocation"
                type="text"
                placeholder="e.g. Lake View, Naivasha or Nairobi"
                value={form.dropoffLocation}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1E4976] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-5">
              <label htmlFor={`${id}-field-15`} className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Destination Floor Level
              </label>
              <select
                id={`${id}-field-15`}
                name="dropoffFloor"
                value={form.dropoffFloor}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1E4976] focus:outline-none"
              >
                {FLOOR_OPTIONS.map((floor) => (
                  <option key={floor} value={floor}>
                    {floor}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Optional Collapsible & Tabbed Item Checklist */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 overflow-hidden">
            <button
              type="button"
              onClick={() => setShowChecklist((prev) => !prev)}
              className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <ClipboardList className="h-4 w-4 text-[#b45309] shrink-0" />
                <div>
                  <span className="text-sm font-bold text-[#1E4976]">
                    Optional: Add Key Furniture, Beds, TV Size or Appliances
                  </span>
                  {optionalCount > 0 && (
                    <span className="ml-2 inline-flex items-center rounded-full bg-[#B45309] px-2 py-0.5 text-[10px] font-bold text-white">
                      {optionalCount} selected
                    </span>
                  )}
                </div>
              </div>
              {showChecklist ? (
                <ChevronUp className="h-4 w-4 text-slate-600 shrink-0" />
              ) : (
                <ChevronDown className="h-4 w-4 text-slate-600 shrink-0" />
              )}
            </button>

            {showChecklist && (
              <div className="border-t border-slate-200 bg-white p-4 space-y-4">
                {/* Beds & TV Size */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor={`${id}-field-16`} className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Number of Beds
                    </label>
                    <select
                      id={`${id}-field-16`}
                      name="bedCount"
                      value={form.bedCount}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-[#1E4976] focus:outline-none"
                    >
                      <option value="">Skip / Not sure yet</option>
                      <option value="1 Bed">1 Bed</option>
                      <option value="2 Beds">2 Beds</option>
                      <option value="3 Beds">3 Beds</option>
                      <option value="4+ Beds">4+ Beds</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor={`${id}-field-17`} className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                      TV Size (If Moving a TV)
                    </label>
                    <select
                      id={`${id}-field-17`}
                      name="tvSize"
                      value={form.tvSize}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-[#1E4976] focus:outline-none"
                    >
                      <option value="">Skip / No TV</option>
                      <option value="32 - 43 TV">32&quot; - 43&quot; TV</option>
                      <option value="50 - 55 TV">50&quot; - 55&quot; TV</option>
                      <option value="65 or Larger TV">65&quot; or Larger TV</option>
                      <option value="Multiple TVs">Multiple TVs</option>
                    </select>
                  </div>
                </div>

                {/* Category Tabs so only one small group shows at a time */}
                <div className="flex flex-wrap gap-1.5 border-b border-slate-100 pb-2">
                  {CHECKLIST_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`min-h-[44px] rounded-lg px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                        activeTab === tab.id
                          ? "bg-[#1E4976] text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {CHECKLIST_TABS.find((t) => t.id === activeTab)?.items.map((item) => {
                    const checked = form.selectedItems.includes(item);
                    return (
                      <label
                        key={item}
                        className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-xs sm:text-sm transition-colors cursor-pointer ${
                          checked
                            ? "border-[#1E4976] bg-[#1E4976]/10 text-[#1E4976] font-semibold"
                            : "border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleItem(item)}
                          className="h-4 w-4 rounded border-slate-300 accent-[#1E4976]"
                        />
                        <span>{item}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="pt-2 flex items-center justify-between gap-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setError("");
                setDetailStep(1);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </button>

            <button
              type="button"
              onClick={handleDetailNext}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1E4976] px-6 py-3 text-sm font-bold text-white hover:bg-[#163759] transition-colors cursor-pointer"
            >
              <span>Review &amp; Notes</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Quick Summary, Email/Notes & Submit */}
      {detailStep === 3 && (
        <div className="space-y-5">
          {/* Friendly Recap Card */}
          <div className="rounded-xl border border-[#1E4976]/15 bg-slate-50 p-4 text-xs sm:text-sm space-y-1.5">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#1E4976]">
              Your Move Summary
            </p>
            <p className="text-slate-800">
              <span className="font-semibold">{form.fullName}</span> ({form.phone})   {" "}
              <span className="font-semibold text-[#1E4976]">{form.propertySize}</span>
            </p>
            <p className="text-slate-700">
              From <span className="font-semibold">{form.pickupLocation}</span> ({form.pickupFloor})
              {form.dropoffLocation ? (
                <>
                  {" "}     <span className="font-semibold">{form.dropoffLocation}</span> ({form.dropoffFloor})
                </>
              ) : null}
            </p>
            {optionalCount > 0 && (
              <p className="text-xs font-semibold text-[#b45309]">
                Selected items: {[form.bedCount, form.tvSize, ...form.selectedItems].filter(Boolean).join(", ")}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={`${id}-field-18`} className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Email for Quote Copy (Optional)
              </label>
              <input
                id={`${id}-field-18`}
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1E4976] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor={`${id}-field-19`} className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Special Instructions or Extra Items
              </label>
              <input
                id={`${id}-field-19`}
                name="notes"
                type="text"
                placeholder="e.g. Fragile glass, gate code, weekend move..."
                value={form.notes}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1E4976] focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setError("");
                setDetailStep(2);
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Edit Route / Items</span>
            </button>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <span className="inline-flex items-center gap-1 text-xs text-slate-600">
                <ShieldCheck className="h-4 w-4 text-[#1E4976] shrink-0" />
                <span>No obligation quote</span>
              </span>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#B45309] px-6 py-3 text-sm font-bold text-white hover:bg-[#e08212] disabled:opacity-60 transition-colors shadow-sm cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending Request...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Get My Relocation Quote
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
