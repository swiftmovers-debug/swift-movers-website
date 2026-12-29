import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  XCircle,
  ShieldCheck,
  Clock,
  KeyRound,
  ClipboardCheck,
  AlertTriangle,
  HelpCircle,
  ArrowRight,
  Phone,
  MessageSquare,
  Sparkles
} from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import InquiryForm from "@/components/InquiryForm";
import {
  OVERHAUL_SERVICE_PAGES,
  SERVICE_LANDING_PAGES,
  FEATURED_ESTATE_PAGES,
  CORRIDORS,
  SITE_CONFIG
} from "@/lib/routesData";

export const dynamicParams = false;

const SLUGS = Object.keys(OVERHAUL_SERVICE_PAGES);

const SERVICE_ACCENT_PHOTOS = {
  "full-house-moving": {
    opening: {
      src: "/Images/Swift Movers Team Packing Items.webp",
      alt: "Swift Relocation Movers crew carefully boxing and packing household items in Naivasha"
    },
    mid: {
      src: "/Images/Swift Movers Truck.webp",
      alt: "Enclosed Swift Relocation Movers truck prepared for household transport"
    }
  },
  "same-building-moves": {
    opening: {
      src: "/Images/Swift Movers Team Naivasha.webp",
      alt: "Swift Relocation Movers crew serving residential courts and estates in Naivasha"
    },
    mid: {
      src: "/Images/Swift Movers Team Packing Items.webp",
      alt: "Crew wrapping items for careful carrying between units and floors"
    }
  },
  "packing-and-wrapping": {
    opening: {
      src: "/Images/3ply and 5ply packaging boxes.webp",
      alt: "Swift Movers packing and wrapping materials in Naivasha: 3-ply and 5-ply boxes, cushion roll, corrugated cover and tape"
    },
    mid: {
      src: "/Images/Stackable Plastic Storage.webp",
      alt: "Stackable plastic packing containers used for bulky and light household goods in Naivasha"
    }
  },
  "office-relocation": {
    opening: {
      src: "/Images/Swift Movers Team Loading Lorry.webp",
      alt: "Swift Relocation Movers team loading commercial office items onto a truck"
    },
    mid: {
      src: "/Images/Swift Movers Truck.webp",
      alt: "Enclosed moving truck used for scheduled business and commercial transfers"
    }
  },
  "container-and-flatbed-transport": {
    opening: {
      src: "/Images/Container in a Yard.webp",
      alt: "Container staged in a yard prepared for loading and road transport"
    },
    mid: {
      src: "/Images/Flatbed with Hydraulic Lift for Containers.webp",
      alt: "Flatbed truck equipped for container loading and corridor haulage"
    }
  }
};

function assertNoPlaceholders(value, pathLabel = "overhaulService") {
  if (typeof value === "string") {
    if (value.includes("[OWNER") || /(^|[^a-zA-Z0-9])_+([^a-zA-Z0-9]|$)/.test(value)) {
      throw new Error(`Unresolved placeholder in ${pathLabel}: ${value}`);
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((v, idx) => assertNoPlaceholders(v, `${pathLabel}[${idx}]`));
    return;
  }
  if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      assertNoPlaceholders(v, `${pathLabel}.${k}`);
    }
  }
}

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = OVERHAUL_SERVICE_PAGES[slug];
  if (!page) return {};
  assertNoPlaceholders(page, slug);

  const canonicalUrl = `${SITE_CONFIG.domain}/services/${page.slug}`;
  const imageUrl = `${SITE_CONFIG.domain}${encodeURI(page.image.src)}`;

  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: canonicalUrl,
      siteName: SITE_CONFIG.businessName,
      type: "website",
      images: [{ url: imageUrl, alt: page.image.alt }]
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
      images: [imageUrl]
    }
  };
}

export default async function ServiceOverhaulPage({ params }) {
  const { slug } = await params;
  const page = OVERHAUL_SERVICE_PAGES[slug];
  if (!page) notFound();
  assertNoPlaceholders(page, slug);

  const accents = SERVICE_ACCENT_PHOTOS[slug] || SERVICE_ACCENT_PHOTOS["full-house-moving"];
  const pageUrl = `${SITE_CONFIG.domain}/services/${page.slug}`;
  const serviceMap = Object.fromEntries(SERVICE_LANDING_PAGES.map((s) => [s.slug, s]));
  const estateMap = Object.fromEntries(FEATURED_ESTATE_PAGES.map((e) => [e.slug, e]));
  const corridorMap = Object.fromEntries(CORRIDORS.map((c) => [c.slug, c]));

  const relatedServices = (page.related?.services || []).map((s) => serviceMap[s]).filter(Boolean);
  const relatedRoutes = (page.related?.routes || []).map((r) => corridorMap[r]).filter(Boolean);
  const relatedEstates = (page.related?.estates || []).map((e) => estateMap[e]).filter(Boolean);

  const relatedColsClass =
    [relatedServices.length > 0, relatedRoutes.length > 0, relatedEstates.length > 0].filter(Boolean).length === 2
      ? "lg:grid-cols-2"
      : "lg:grid-cols-3";

  const graph = [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: page.metaTitle,
      description: page.metaDescription,
      dateModified: page.lastUpdated,
      isPartOf: { "@id": `${SITE_CONFIG.domain}/#website` }
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: page.h1,
      serviceType: page.h1,
      description: page.shortAnswer,
      url: pageUrl,
      provider: { "@id": `${SITE_CONFIG.domain}/#organization` },
      areaServed: [
        { "@type": "City", name: "Naivasha" },
        ...relatedRoutes.map((r) => ({ "@type": "Place", name: r.label }))
      ]
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_CONFIG.domain}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_CONFIG.domain}/services` },
        { "@type": "ListItem", position: 3, name: page.breadcrumbLabel, item: pageUrl }
      ]
    }
  ];

  if (Array.isArray(page.faqs) && page.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a }
      }))
    });
  }

  const hasSteps =
    (page.steps?.before?.length || 0) > 0 ||
    (page.steps?.during?.length || 0) > 0 ||
    (page.steps?.after?.length || 0) > 0;

  const renderPackingPhoto = (index, compact = false, reverse = false) => {
    if (page.slug !== "packing-and-wrapping") return null;
    const pool = Array.isArray(page.gallery) && page.gallery.length ? page.gallery : [
      {
        src: "/Images/3ply and 5ply packaging boxes.webp",
        alt: "Swift Movers packing and wrapping materials in Naivasha: 3-ply and 5-ply boxes, soft cushion roll, corrugated cover and tape",
        caption: "3-ply & 5-ply boxes with wrapping essentials"
      },
      {
        src: "/Images/Packaging Boxes.webp",
        alt: "Stacked and sealed 3-ply and 5-ply moving boxes ready for labelling and dispatch",
        caption: "Sealed moving cartons"
      },
      {
        src: "/Images/packing-boxes.webp",
        alt: "Flat-packed corrugated cartons alongside an assembled box for household packing",
        caption: "Flat-pack & assembled cartons"
      },
      {
        src: "/Images/Packing Containers.webp",
        alt: "Stackable plastic packing containers for household goods and room organization",
        caption: "Plastic packing containers"
      },
      {
        src: "/Images/Stackable Plastic Storage.webp",
        alt: "Assorted stackable plastic storage containers for bulky and light household items",
        caption: "Stackable storage containers"
      }
    ];
    const item = pool[index];
    if (!item) return null;
    const notes = [{"kicker":"CARTON SPECS","heading":"3-ply & 5-ply protection with cushion rolls","body":"Double-wall 5-ply cartons take heavy kitchenware, books and small appliances; 3-ply suits lighter household goods alongside foam/bubble wraps.","bullets":["Corner guards for frames & glass","Sealed seams before loading"]},{"kicker":"SEALED HANDOFF","heading":"Labelled cartons ready for courier or storage","body":"Every box is taped, room-tagged and marked for orientation so couriers, loaders or storekeepers know what stays upright.","bullets":["Fragile & THIS SIDE UP tags","Inventory grouping by room"]},{"kicker":"FLAT-PACK & ASSEMBLED","heading":"Right-sized boxes without wasted void space","body":"Matching carton dimensions to item weight prevents crushing during stacking and keeps lifting balanced on stairs.","bullets":["Snug internal padding","No over-packed bulging flaps"]},{"kicker":"RIGID CONTAINERS","heading":"Moisture-resistant crates for delicate & loose gear","body":"Structured totes protect small hardware, pantry items and high-risk goods from damp floors and shifting during transit.","bullets":["Lid-locked dust barrier","Easy stackable footprint"]},{"kicker":"STORAGE READY","heading":"Stackable totes for medium-term holding","body":"Uniform latching bins keep seasonal clothes, decor and documents organized while waiting on a move date or handover.","bullets":["Clean off-the-floor stacking","Clearer handover counts"]}];
    const note = notes[index] || {
      kicker: "PACKING STANDARD",
      heading: item.caption || "Structured protection",
      body: item.alt,
      bullets: []
    };
    return (
      <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <figure className={`md:col-span-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 ${reverse ? "md:order-2" : ""}`}>
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src={encodeURI(item.src)}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>
            {item.caption && (
              <figcaption className="border-t border-slate-200/80 px-3.5 py-2 text-xs font-semibold text-slate-600">
                {item.caption}
              </figcaption>
            )}
          </figure>
          <div className={`md:col-span-6 space-y-3 ${reverse ? "md:order-1" : ""}`}>
            <p className="text-[11px] font-extrabold tracking-wider uppercase text-[#b45309]">{note.kicker}</p>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#122d49] leading-snug">{note.heading}</h3>
            <p className="text-sm text-slate-700 leading-relaxed">{note.body}</p>
            {note.bullets?.length > 0 && (
              <ul className="space-y-1.5 pt-1 text-xs sm:text-sm font-medium text-slate-700">
                {note.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FDB913] shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    );
  };
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <SiteHeader quoteHref="#service-quick-quote" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph })
        }}
      />

      <main className="flex-1">
        {/* 1 & 2. Visible Breadcrumb + Hero */}
        <section className="relative overflow-hidden bg-[#122d49] text-white py-9 sm:py-12 border-b border-white/10">
          <Image
            src={page.image.src}
            alt={page.image.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1280px"
            className="object-cover object-center opacity-45"
          />
          <div
            className="absolute inset-0 bg-gradient-to-br from-[#0e243b]/92 via-[#153659]/85 to-[#122d49]/95"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 space-y-6">
            <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-300">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link href="/" className="hover:text-[#FDB913] transition-colors">Home</Link>
                </li>
                <li aria-hidden="true" className="text-slate-400">/</li>
                <li>
                  <Link href="/services" className="hover:text-[#FDB913] transition-colors">Services</Link>
                </li>
                <li aria-hidden="true" className="text-slate-400">/</li>
                <li className="text-[#FDB913] font-semibold" aria-current="page">
                  {page.breadcrumbLabel}
                </li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-8 space-y-3.5">
                <p className="inline-flex items-center gap-1.5 rounded-full border border-[#FDB913]/45 bg-[#FDB913]/15 px-3.5 py-1 text-xs font-bold tracking-wide text-[#FDB913]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {page.eyebrow}
                </p>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
                  {page.h1}
                </h1>
                <p className="text-base sm:text-lg font-semibold text-amber-200">
                  {page.subheading}
                </p>
                <p className="text-sm sm:text-base font-normal text-slate-100 leading-relaxed max-w-3xl">
                  {page.shortAnswer}
                </p>

                {page.heroChips?.length > 0 && (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs sm:text-sm font-semibold text-white max-w-3xl">
                    {page.heroChips.map((chip) => (
                      <li
                        key={chip}
                        className="flex items-center gap-2 rounded-xl bg-white/10 border border-white/15 px-3 py-2 backdrop-blur-xs"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#FDB913] shrink-0" />
                        <span>{chip}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="lg:col-span-4 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4 sm:p-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#FDB913]">
                  Direct Naivasha Dispatch
                </p>
                <p className="text-sm font-normal text-slate-100 leading-snug">
                  Speak directly with our team for availability, crew sizing, and same-day M-Pesa confirmation.
                </p>
                <div className="flex flex-col sm:flex-row lg:flex-col gap-2 pt-1">
                  <a
                    href={`tel:${SITE_CONFIG.phoneInternational}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FDB913] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#122d49] hover:bg-amber-300 transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    Call {SITE_CONFIG.phoneDisplay}
                  </a>
                  <a
                    href={`https://wa.me/${SITE_CONFIG.phoneInternational.replace(/[^0-9]/g, "")}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-white/20 transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                </div>
                <p className="text-[11px] font-normal text-slate-300">
                  {SITE_CONFIG.hoursLabel} &bull; {SITE_CONFIG.paymentMethods.join(", ")}
                </p>
              </div>
            </div>

            <div className="w-full pt-1">
              <InquiryForm
                compact
                id="service-quick-quote"
                initialPickup="Naivasha"
                initialMoveCategory={page.formCategory}
              />
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-12 sm:py-14 space-y-12">
          {/* 3. Opening Story + Service Photo */}
          {page.opening?.length > 0 && (
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 rounded-3xl border-l-4 border-[#FDB913] bg-white p-6 sm:p-8 shadow-xs flex flex-col justify-center space-y-3">
                {page.opening.map((para) => (
                  <p
                    key={para}
                    className="text-sm sm:text-base font-normal text-slate-700 leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </div>
              <div className="lg:col-span-5 relative min-h-[240px] sm:min-h-[280px] rounded-3xl overflow-hidden shadow-xs border border-slate-200 bg-white">
                <Image
                  src={accents.opening.src}
                  alt={accents.opening.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-center"
                />
              </div>
            </section>
          )}

          {/* 4. Is This For You? */}
          {page.audience?.length > 0 && (
            <section className="space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">Fit &amp; Scenarios</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#122d49]">
                  Is this the right service for you?
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
                {page.audience.map((item, index) => (
                  <div
                    key={item.title}
                    className="h-full rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs hover:border-[#1E4976]/40 transition-colors flex flex-col space-y-2"
                  >
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#122d49]/10 text-xs font-extrabold text-[#122d49]">
                      {index + 1}
                    </span>
                    <h3 className="text-base font-bold text-[#122d49]">{item.title}</h3>
                    <p className="text-sm font-normal text-slate-700 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
              {page.rearrangeNote && (
                <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 space-y-1.5">
                  <h3 className="text-base font-bold text-[#122d49]">{page.rearrangeNote.heading}</h3>
                  <p className="text-sm font-normal text-slate-700 leading-relaxed">{page.rearrangeNote.text}</p>
                </div>
              )}
              {page.itemsPacked && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
                  <h3 className="text-base font-bold text-[#122d49]">{page.itemsPacked.heading}</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-sm font-normal text-slate-700">
                    {page.itemsPacked.items.map((it) => (
                      <li key={it} className="flex items-start gap-2 rounded-xl bg-slate-50 px-3 py-2">
                        <CheckCircle2 className="h-4 w-4 text-[#b45309] shrink-0 mt-0.5" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {page.officeItems && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
                  <h3 className="text-base font-bold text-[#122d49]">{page.officeItems.heading}</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm font-normal text-slate-700">
                    {page.officeItems.items.map((it) => (
                      <li key={it} className="flex items-start gap-2 rounded-xl bg-slate-50 px-3 py-2">
                        <CheckCircle2 className="h-4 w-4 text-[#b45309] shrink-0 mt-0.5" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {renderPackingPhoto(0, true, false)}

          {/* 5. Step-by-Step Process */}
          {hasSteps && (
            <section className="rounded-3xl bg-slate-100/80 border border-slate-200/80 p-6 sm:p-8 space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">Execution Flow</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#122d49]">
                  How it works, step by step
                </h2>
              </div>

              {(page.steps.before?.length > 0 || page.steps.after?.length > 0) && (
                <div
                  className={`grid grid-cols-1 gap-5 items-stretch ${
                    page.steps.before?.length > 0 && page.steps.after?.length > 0
                      ? "md:grid-cols-2"
                      : ""
                  }`}
                >
                  {page.steps.before?.length > 0 && (
                    <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-3">
                      <div className="inline-flex items-center gap-2 rounded-lg bg-[#122d49] px-2.5 py-1 text-xs font-bold text-white">
                        Phase 1: Before move day
                      </div>
                      <ul className="space-y-2.5 text-sm font-normal text-slate-700 leading-relaxed">
                        {page.steps.before.map((s) => (
                          <li key={s} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#b45309] shrink-0" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {page.steps.after?.length > 0 && (
                    <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-3">
                      <div className="inline-flex items-center gap-2 rounded-lg bg-emerald-800 px-2.5 py-1 text-xs font-bold text-white">
                        Phase 3: After arrival
                      </div>
                      <ul className="space-y-2.5 text-sm font-normal text-slate-700 leading-relaxed">
                        {page.steps.after.map((s) => (
                          <li key={s} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {page.steps.during?.length > 0 && (
                <div className="rounded-2xl border border-[#1E4976]/25 bg-white p-5 sm:p-6 shadow-xs space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-lg bg-[#1E4976] px-2.5 py-1 text-xs font-bold text-white">
                    {page.slug !== "packing-and-wrapping" && <>Phase 2: During the move</>}
                  </div>
                  <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 text-sm font-normal text-slate-700 leading-relaxed">
                    {page.steps.during.map((s, idx) => (
                      <li key={s} className="flex items-start gap-2.5">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-100 text-xs font-extrabold text-[#92400e] shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {page.settledNote && (
                <div className="rounded-2xl bg-[#122d49] text-white p-5 sm:p-6 space-y-1.5">
                  <h3 className="text-base sm:text-lg font-extrabold text-[#FDB913]">{page.settledNote.heading}</h3>
                  <p className="text-sm font-normal text-slate-100 leading-relaxed">{page.settledNote.text}</p>
                </div>
              )}

              {page.downtimeTips && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2.5">
                  <h3 className="text-base font-bold text-[#122d49]">{page.downtimeTips.heading}</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm font-normal text-slate-700">
                    {page.downtimeTips.items.map((tip) => (
                      <li key={tip} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#b45309] shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {page.tvGuide && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2.5">
                  <h3 className="text-base font-bold text-[#122d49]">{page.tvGuide.heading}</h3>
                  <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2 list-decimal pl-5 text-sm font-normal text-slate-700">
                    {page.tvGuide.steps.map((st) => <li key={st}>{st}</li>)}
                  </ol>
                </div>
              )}
            </section>
          )}

          {renderPackingPhoto(1, true, true)}

          {/* 6. Time Benchmarks + Companion Photo */}
          {(page.timeBenchmarks?.length > 0 || page.timeNotes) && (
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b45309]">
                  <Clock className="h-4 w-4" />
                  <span>Crew Timing Benchmarks</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#122d49]">
                  How long it takes
                </h2>
                {page.timeBenchmarks?.length > 0 && (
                  <div className="overflow-x-auto rounded-2xl border border-slate-200">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-100 text-xs uppercase tracking-wider text-slate-600">
                        <tr>
                          <th scope="col" className="py-3 px-4 font-bold">Stage / Home Size</th>
                          <th scope="col" className="py-3 px-4 font-bold">Benchmark</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {page.timeBenchmarks.map((row) => (
                          <tr key={row.label} className="hover:bg-slate-50/70">
                            <th scope="row" className="py-3 px-4 font-semibold text-slate-800">{row.label}</th>
                            <td className="py-3 px-4 font-extrabold text-[#1E4976] whitespace-nowrap">{row.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {page.timeNotes && (
                  <p className="text-sm font-normal text-slate-700 leading-relaxed bg-slate-50 rounded-2xl p-4 border border-slate-200/80">
                    {page.timeNotes}
                  </p>
                )}
              </div>

              <div className="lg:col-span-4 relative min-h-[240px] rounded-3xl overflow-hidden border border-slate-200 shadow-xs bg-white">
                <Image
                  src={accents.mid.src}
                  alt={accents.mid.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover object-center"
                />
              </div>
            </section>
          )}

          {renderPackingPhoto(2, true, false)}

          {/* 7. Included vs Not Included */}
          {(page.included?.length > 0 || page.notIncluded?.length > 0) && (
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {page.included?.length > 0 && (
                <div className="h-full rounded-2xl border border-emerald-200/90 bg-white p-6 shadow-xs space-y-3">
                  <h2 className="text-lg font-extrabold text-[#122d49]">What is included</h2>
                  <ul className="space-y-2.5 text-sm font-normal text-slate-700">
                    {page.included.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {page.notIncluded?.length > 0 && (
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-3">
                  <h2 className="text-lg font-extrabold text-[#122d49]">What is not included</h2>
                  <ul className="space-y-2.5 text-sm font-normal text-slate-700">
                    {page.notIncluded.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <XCircle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {renderPackingPhoto(3, true, true)}

          {/* 8 & 9. Protection + Pricing Factors */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {page.protection?.length > 0 && (
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1E4976]">
                  <ShieldCheck className="h-4 w-4 text-[#b45309]" />
                  <span>Care Standards</span>
                </div>
                <h2 className="text-xl font-extrabold text-[#122d49]">
                  How we protect your belongings
                </h2>
                <ul className="space-y-2 text-sm font-normal text-slate-700">
                  {page.protection.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#b45309] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(page.priceFactors?.length > 0 || page.priceTable?.length > 0) && (
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#b45309]">Transparent Quoting</p>
                <h2 className="text-xl font-extrabold text-[#122d49]">
                  What affects the price
                </h2>
                {page.priceFactors?.length > 0 && (
                  <ul className="space-y-2 text-sm font-normal text-slate-700">
                    {page.priceFactors.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#1E4976] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {page.priceTable?.length > 0 && (
                  <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50">
                    <table className="w-full text-left text-sm">
                      <tbody>
                        {page.priceTable.map((row) => (
                          <tr key={row.label} className="border-b last:border-b-0 border-slate-200">
                            <th scope="row" className="py-2.5 px-3.5 font-semibold text-slate-800">{row.label}</th>
                            <td className="py-2.5 px-3.5 font-bold text-[#1E4976]">{row.price}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* 10. Access & Gate Passes */}
          {page.access?.length > 0 && (
            <section className="rounded-2xl border-l-4 border-[#1E4976] bg-white p-6 shadow-xs space-y-2.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1E4976]">
                <KeyRound className="h-4 w-4 text-[#b45309]" />
                <span>Estates &amp; Security</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#122d49]">
                Access, gate passes and building rules
              </h2>
              {page.access.map((para) => (
                <p key={para} className="text-sm font-normal text-slate-700 leading-relaxed max-w-4xl">{para}</p>
              ))}
            </section>
          )}

          {/* 11. Checklist & Mistakes */}
          {(page.checklist?.length > 0 || page.mistakes?.length > 0) && (
            <section
              className={`grid grid-cols-1 gap-6 items-stretch ${
                page.checklist?.length > 0 && page.mistakes?.length > 0 ? "md:grid-cols-2" : ""
              }`}
            >
              {page.checklist?.length > 0 && (
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-3">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1E4976]">
                    <ClipboardCheck className="h-4 w-4 text-emerald-700" />
                    <span>Move-Day Readiness</span>
                  </div>
                  <h2 className="text-lg font-extrabold text-[#122d49]">Before we arrive: your checklist</h2>
                  <ol
                    className={`text-sm font-normal text-slate-700 gap-x-5 gap-y-2 ${
                      page.checklist.length > 7 && page.mistakes?.length === 0
                        ? "grid grid-cols-1 sm:grid-cols-2"
                        : "space-y-2"
                    }`}
                  >
                    {page.checklist.map((item, idx) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-slate-100 text-xs font-bold text-[#122d49] shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              {page.mistakes?.length > 0 && (
                <div className="h-full rounded-2xl border border-amber-200/90 bg-white p-6 shadow-xs space-y-3">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#b45309]">
                    <AlertTriangle className="h-4 w-4 text-[#b45309]" />
                    <span>Avoid Delays</span>
                  </div>
                  <h2 className="text-lg font-extrabold text-[#122d49]">Mistakes that make a move harder</h2>
                  <ul className="space-y-2.5 text-sm font-normal text-slate-700">
                    {page.mistakes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#b45309] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* 12. Proof */}
          {(page.proof?.movesLabel || page.proof?.note || page.proof?.review) && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-2">
              <h2 className="text-xl font-extrabold text-[#122d49]">Proof from real moves</h2>
              {page.proof.movesLabel && (
                <p className="text-sm font-bold text-[#1E4976]">{page.proof.movesLabel}</p>
              )}
              {page.proof.note && (
                <p className="text-sm font-normal text-slate-700 leading-relaxed">{page.proof.note}</p>
              )}
              {page.proof.review && (
                <blockquote className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-normal text-slate-700">
                  {page.proof.review}
                </blockquote>
              )}
            </section>
          )}

          {/* 13. FAQs */}
          {page.faqs?.length > 0 && (
            <section className="space-y-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#b45309]">
                  <HelpCircle className="h-4 w-4" />
                  <span>Quick Answers</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#122d49]">
                  Frequently asked questions
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                {page.faqs.map((faq) => (
                  <div key={faq.q} className="h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-1.5">
                    <h3 className="text-sm sm:text-base font-bold text-[#122d49]">{faq.q}</h3>
                    <p className="text-sm font-normal text-slate-700 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {renderPackingPhoto(4, true, false)}

          {/* 14. Curated Related Links & Call to Action */}
          <section className={`grid grid-cols-1 gap-5 pt-2 items-stretch ${relatedColsClass}`}>
            {relatedServices.length > 0 && (
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
                <h2 className="text-base font-extrabold text-[#122d49]">Related services</h2>
                <ul className="space-y-2 text-sm font-semibold">
                  {relatedServices.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/services/${item.slug}`}
                        className="inline-flex items-center gap-1.5 text-[#1E4976] hover:text-[#b45309] transition-colors"
                      >
                        <span>{item.linkLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {relatedRoutes.length > 0 && (
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
                <h2 className="text-base font-extrabold text-[#122d49]">Related routes</h2>
                <ul className="space-y-2 text-sm font-semibold">
                  {relatedRoutes.map((route) => (
                    <li key={route.slug}>
                      <Link
                        href={`/${route.slug}`}
                        className="inline-flex items-center gap-1.5 text-[#1E4976] hover:text-[#b45309] transition-colors"
                      >
                        <span>{route.label}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {relatedEstates.length > 0 && (
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
                <h2 className="text-base font-extrabold text-[#122d49]">Naivasha estates</h2>
                <div className="flex flex-wrap gap-2">
                  {relatedEstates.map((estate) => (
                    <Link
                      key={estate.slug}
                      href={`/areas/${estate.slug}`}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#1E4976] hover:bg-[#122d49] hover:text-white transition-colors"
                    >
                      {estate.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </section>

          <section className="rounded-3xl bg-[#122d49] text-white p-6 sm:p-8 shadow-md space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">{page.cta}</h2>
            <p className="text-xs sm:text-sm font-normal text-slate-200">
              {SITE_CONFIG.hoursLabel} &bull; Payment: {SITE_CONFIG.paymentMethods.join(", ")} &bull; Last updated:{" "}
              <time dateTime={page.lastUpdated}>{page.lastUpdated}</time>
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={`tel:${SITE_CONFIG.phoneInternational}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#FDB913] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#122d49] hover:bg-amber-300 transition-colors"
              >
                <Phone className="h-4 w-4" />
                Call {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={`https://wa.me/${SITE_CONFIG.phoneInternational.replace(/[^0-9]/g, "")}`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-white/20 transition-colors"
              >
                <MessageSquare className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
