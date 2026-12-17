import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight, Phone, MessageSquare } from "lucide-react";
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

  const pageUrl = `${SITE_CONFIG.domain}/services/${page.slug}`;
  const serviceMap = Object.fromEntries(SERVICE_LANDING_PAGES.map((s) => [s.slug, s]));
  const estateMap = Object.fromEntries(FEATURED_ESTATE_PAGES.map((e) => [e.slug, e]));
  const corridorMap = Object.fromEntries(CORRIDORS.map((c) => [c.slug, c]));

  const relatedServices = (page.related?.services || []).map((s) => serviceMap[s]).filter(Boolean);
  const relatedRoutes = (page.related?.routes || []).map((r) => corridorMap[r]).filter(Boolean);
  const relatedEstates = (page.related?.estates || []).map((e) => estateMap[e]).filter(Boolean);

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
        <section className="relative overflow-hidden bg-[#163759] text-white py-8 sm:py-10">
          <Image
            src={page.image.src}
            alt={page.image.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1200px"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#122d49]/85 via-[#122d49]/78 to-[#122d49]/92"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 space-y-6">
            <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-200">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link href="/" className="hover:underline">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/services" className="hover:underline">Services</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#FDB913]" aria-current="page">
                  {page.breadcrumbLabel}
                </li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-3">
                <p className="inline-flex items-center rounded-full border border-[#FDB913]/50 bg-[#122d49]/85 px-3 py-1 text-xs font-semibold text-[#FDB913]">
                  {page.eyebrow}
                </p>
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                  {page.h1}
                </h1>
                <p className="text-base font-semibold text-amber-200">
                  {page.subheading}
                </p>
                <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                  {page.shortAnswer}
                </p>

                {page.heroChips?.length > 0 && (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs font-semibold text-white">
                    {page.heroChips.map((chip) => (
                      <li key={chip} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#FDB913] shrink-0" />
                        <span>{chip}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="lg:col-span-5 w-full">
                <InquiryForm
                  compact
                  id="service-quick-quote"
                  initialPickup="Naivasha"
                  initialMoveCategory={page.formCategory}
                />
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-12 space-y-10">
          {page.opening?.length > 0 && (
            <section className="space-y-3 max-w-3xl">
              {page.opening.map((para) => (
                <p key={para} className="text-sm sm:text-base text-slate-800 leading-relaxed">
                  {para}
                </p>
              ))}
            </section>
          )}

          {page.audience?.length > 0 && (
            <section className="space-y-4 border-t border-slate-200 pt-8">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
                Is this the right service for you?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {page.audience.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1">
                    <h3 className="text-sm font-bold text-[#1E4976]">{item.title}</h3>
                    <p className="text-sm text-slate-700 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
              {page.rearrangeNote && (
                <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1 max-w-3xl">
                  <h3 className="text-sm font-bold text-[#1E4976]">{page.rearrangeNote.heading}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{page.rearrangeNote.text}</p>
                </div>
              )}
              {page.itemsPacked && (
                <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2 max-w-3xl">
                  <h3 className="text-sm font-bold text-[#1E4976]">{page.itemsPacked.heading}</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm text-slate-700">
                    {page.itemsPacked.items.map((it) => (
                      <li key={it} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#b45309] shrink-0 mt-0.5" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {page.officeItems && (
                <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2 max-w-3xl">
                  <h3 className="text-sm font-bold text-[#1E4976]">{page.officeItems.heading}</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm text-slate-700">
                    {page.officeItems.items.map((it) => (
                      <li key={it} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#b45309] shrink-0 mt-0.5" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {hasSteps && (
            <section className="space-y-4 border-t border-slate-200 pt-8 max-w-4xl">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
                How it works, step by step
              </h2>
              {page.steps.before?.length > 0 && (
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-slate-900">Before move day</h3>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                    {page.steps.before.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
              )}
              {page.steps.during?.length > 0 && (
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-slate-900">During the move</h3>
                  <ol className="list-decimal pl-5 space-y-1 text-sm text-slate-700">
                    {page.steps.during.map((s) => <li key={s}>{s}</li>)}
                  </ol>
                </div>
              )}
              {page.steps.after?.length > 0 && (
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-slate-900">After arrival</h3>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                    {page.steps.after.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
              )}
              {page.settledNote && (
                <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1">
                  <h3 className="text-sm font-bold text-[#1E4976]">{page.settledNote.heading}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{page.settledNote.text}</p>
                </div>
              )}
              {page.downtimeTips && (
                <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
                  <h3 className="text-sm font-bold text-[#1E4976]">{page.downtimeTips.heading}</h3>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                    {page.downtimeTips.items.map((tip) => <li key={tip}>{tip}</li>)}
                  </ul>
                </div>
              )}
              {page.tvGuide && (
                <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
                  <h3 className="text-sm font-bold text-[#1E4976]">{page.tvGuide.heading}</h3>
                  <ol className="list-decimal pl-5 space-y-1 text-sm text-slate-700">
                    {page.tvGuide.steps.map((st) => <li key={st}>{st}</li>)}
                  </ol>
                </div>
              )}
            </section>
          )}

          {(page.timeBenchmarks?.length > 0 || page.timeNotes) && (
            <section className="space-y-3 border-t border-slate-200 pt-8 max-w-4xl">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
                How long it takes
              </h2>
              {page.timeBenchmarks?.length > 0 && (
                <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                  <table className="w-full text-left text-sm">
                    <tbody>
                      {page.timeBenchmarks.map((row) => (
                        <tr key={row.label} className="border-b last:border-b-0 border-slate-200">
                          <th scope="row" className="py-2.5 px-4 font-semibold text-slate-800">{row.label}</th>
                          <td className="py-2.5 px-4 text-slate-700 font-bold">{row.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {page.timeNotes && (
                <p className="text-sm text-slate-700 leading-relaxed">{page.timeNotes}</p>
              )}
            </section>
          )}

          {(page.included?.length > 0 || page.notIncluded?.length > 0) && (
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-200 pt-8">
              {page.included?.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5">
                  <h2 className="text-lg font-extrabold text-[#1E4976]">What is included</h2>
                  <ul className="space-y-2 text-sm text-slate-700">
                    {page.included.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#b45309] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {page.notIncluded?.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5">
                  <h2 className="text-lg font-extrabold text-[#1E4976]">What is not included</h2>
                  <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                    {page.notIncluded.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              )}
            </section>
          )}

          {page.protection?.length > 0 && (
            <section className="space-y-3 border-t border-slate-200 pt-8 max-w-3xl">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
                How we protect your belongings
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
                {page.protection.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          )}

          {(page.priceFactors?.length > 0 || page.priceTable?.length > 0) && (
            <section className="space-y-3 border-t border-slate-200 pt-8 max-w-3xl">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
                What affects the price
              </h2>
              {page.priceFactors?.length > 0 && (
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
                  {page.priceFactors.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
              {page.priceTable?.length > 0 && (
                <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                  <table className="w-full text-left text-sm">
                    <tbody>
                      {page.priceTable.map((row) => (
                        <tr key={row.label} className="border-b last:border-b-0 border-slate-200">
                          <th scope="row" className="py-2.5 px-4 font-semibold text-slate-800">{row.label}</th>
                          <td className="py-2.5 px-4 font-bold text-[#1E4976]">{row.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}

          {page.access?.length > 0 && (
            <section className="space-y-2.5 border-t border-slate-200 pt-8 max-w-3xl">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
                Access, gate passes and building rules
              </h2>
              {page.access.map((para) => (
                <p key={para} className="text-sm text-slate-700 leading-relaxed">{para}</p>
              ))}
            </section>
          )}

          {(page.checklist?.length > 0 || page.mistakes?.length > 0) && (
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-200 pt-8">
              {page.checklist?.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5">
                  <h2 className="text-lg font-extrabold text-[#1E4976]">Before we arrive: your checklist</h2>
                  <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-700">
                    {page.checklist.map((item) => <li key={item}>{item}</li>)}
                  </ol>
                </div>
              )}
              {page.mistakes?.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5">
                  <h2 className="text-lg font-extrabold text-[#1E4976]">Mistakes that make a move harder</h2>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
                    {page.mistakes.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              )}
            </section>
          )}

          {(page.proof?.movesLabel || page.proof?.note || page.proof?.review) && (
            <section className="space-y-2.5 border-t border-slate-200 pt-8 max-w-3xl">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">Proof from real moves</h2>
              {page.proof.movesLabel && (
                <p className="text-sm font-bold text-slate-900">{page.proof.movesLabel}</p>
              )}
              {page.proof.note && (
                <p className="text-sm text-slate-700 leading-relaxed">{page.proof.note}</p>
              )}
              {page.proof.review && (
                <blockquote className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
                  {page.proof.review}
                </blockquote>
              )}
            </section>
          )}

          {page.faqs?.length > 0 && (
            <section className="space-y-4 border-t border-slate-200 pt-8 max-w-3xl">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E4976]">
                Frequently asked questions
              </h2>
              <div className="space-y-3">
                {page.faqs.map((faq) => (
                  <div key={faq.q} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1">
                    <h3 className="text-sm font-bold text-[#1E4976]">{faq.q}</h3>
                    <p className="text-sm text-slate-700 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 border-t border-slate-200 pt-8">
            {relatedServices.length > 0 && (
              <div className="space-y-2.5">
                <h2 className="text-base font-extrabold text-[#1E4976]">Related services</h2>
                <ul className="space-y-1.5 text-sm font-semibold">
                  {relatedServices.map((item) => (
                    <li key={item.slug}>
                      <Link href={`/services/${item.slug}`} className="inline-flex items-center gap-1.5 text-[#1E4976] hover:text-[#b45309]">
                        <span>{item.linkLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {relatedRoutes.length > 0 && (
              <div className="space-y-2.5">
                <h2 className="text-base font-extrabold text-[#1E4976]">Related routes</h2>
                <ul className="space-y-1.5 text-sm font-semibold">
                  {relatedRoutes.map((route) => (
                    <li key={route.slug}>
                      <Link href={`/${route.slug}`} className="inline-flex items-center gap-1.5 text-[#1E4976] hover:text-[#b45309]">
                        <span>{route.label}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {relatedEstates.length > 0 && (
              <div className="space-y-2.5">
                <h2 className="text-base font-extrabold text-[#1E4976]">Naivasha estates</h2>
                <div className="flex flex-wrap gap-2">
                  {relatedEstates.map((estate) => (
                    <Link
                      key={estate.slug}
                      href={`/areas/${estate.slug}`}
                      className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#1E4976] hover:bg-slate-100"
                    >
                      {estate.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </section>

          <section className="rounded-2xl bg-[#163759] text-white p-6 space-y-3">
            <h2 className="text-lg sm:text-xl font-extrabold">{page.cta}</h2>
            <p className="text-xs text-slate-200">
              {SITE_CONFIG.hoursLabel} &bull; Payment: {SITE_CONFIG.paymentMethods.join(", ")} &bull; Last updated:{" "}
              <time dateTime={page.lastUpdated}>{page.lastUpdated}</time>
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={`tel:${SITE_CONFIG.phoneInternational}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#FDB913] px-4 py-2 text-xs font-bold text-[#122d49]"
              >
                <Phone className="h-4 w-4" />
                Call {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={`https://wa.me/${SITE_CONFIG.phoneInternational.replace(/[^0-9]/g, "")}`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold text-white"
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
