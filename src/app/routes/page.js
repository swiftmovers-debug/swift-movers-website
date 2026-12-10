import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { CORRIDORS, SITE_CONFIG } from "@/lib/routesData";

const totalCorridorMoves = CORRIDORS.reduce((sum, c) => sum + (c.facts?.movesCompleted || 0), 0);

export const metadata = {
  title: "Moving Corridors & Routes",
  description: `Explore two-way moving corridors from Naivasha across Kenya (${totalCorridorMoves} corridor moves of ${SITE_CONFIG.completedMoves} total moves completed). ${SITE_CONFIG.hoursLabel}.`,
  alternates: { canonical: "/routes" }
};

export default function RoutesHubPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <SiteHeader quoteHref="/contact" />
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-14 space-y-8">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#1E4976]">
            Two-Way Moving Routes &amp; Corridors
          </h1>
          <p className="text-sm sm:text-base text-slate-700 max-w-3xl">
            {totalCorridorMoves} corridor moves (and {SITE_CONFIG.localMoves} local Naivasha moves; {SITE_CONFIG.completedMoves} total moves completed) with 4-8 crew members and {SITE_CONFIG.fleetSummary ? SITE_CONFIG.fleetSummary.toLowerCase() : "right-sized enclosed trucks"}. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CORRIDORS.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2 hover:border-[#1E4976] transition-colors"
            >
              <h2 className="text-base font-extrabold text-[#1E4976]">{c.label}</h2>
              <p className="text-xs font-semibold text-slate-500">
                {c.facts.distance} · {c.facts.driveTime} · {c.facts.movesCompleted} {c.facts.movesCompleted === 1 ? "move" : "moves"}
              </p>
              <p className="text-xs text-slate-700 leading-relaxed">{c.facts.startingPrices}</p>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
