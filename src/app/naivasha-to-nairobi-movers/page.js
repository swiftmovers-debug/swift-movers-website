import RouteLandingPage from "@/components/RouteLandingPage";

export const metadata = {
  title: "Naivasha to Nairobi Movers | Home & Office Relocation — Swift Movers",
  description: "Reliable movers from Naivasha to Nairobi. Protective packing, floor-to-floor loading, and fast quotes for bedsitters, apartments, homes, and offices along A104."
};

export default function Page() {
  return (
    <RouteLandingPage
      heroImage="/Images/Swift Movers Truck.jpeg"
      origin="Naivasha"
      destination="Nairobi"
      headline="Movers From Naivasha to Nairobi"
      subheadline="Smooth residential and commercial relocation from Naivasha to Nairobi estates and apartments, with careful furniture wrapping and organized highway transport."
      corridorSummary="We regularly handle moves from Naivasha towns and estates to Nairobi along the A104 corridor—coordinating loading times, stair/lift access, and safe placement at your new address."
      highlights={[
    "Protective wrapping for TVs, glass tables, sofas, and appliances",
    "Bedsitters, 1–4+ bedroom homes, maisonettes, and offices",
    "Transparent pickup-to-drop-off floor and item planning",
    "Instant reference code with optional WhatsApp photo/video sharing"
      ]}
      destinationsList={[
    "Westlands & Kilimani",
    "Kileleshwa & Lavington",
    "Kasarani & Roysambu",
    " Embakasi & Tassia",
    "South B & South C",
    "CBD & Upper Hill"
      ]}
      formId="naivasha-nairobi-quote-form"
    />
  );
}


