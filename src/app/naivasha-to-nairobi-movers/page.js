import RouteLandingPage from "@/components/RouteLandingPage";

export const metadata = {
  title: "Movers From Naivasha to Nairobi | Swift Relocation Movers",
  description:
    "Reliable home, apartment, and office relocation from Naivasha to Nairobi with protective wrapping, packing, transport, and room setup."
};

export default function NaivashaToNairobiMoversPage() {
  return (
    <RouteLandingPage
      origin="Naivasha"
      destination="Nairobi"
      headline="Movers From Naivasha to Nairobi"
      subheadline="Reliable home, apartment, and office relocation from Naivasha to Nairobi with protective wrapping, packing, transport, and room setup."
      corridorSummary="Whether relocating from Naivasha to Nairobi apartments, gated estates, or office spaces, our crew handles wrapping, packing, highway transport, unloading, unpacking, and room arranging cleanly."
      highlights={[
        "Protective wrapping for TVs, glass tables, appliances, and furniture",
        "Floor-to-floor coordination for apartments with stairs or lifts",
        "Optional unpacking and room arranging—curtain fitting, kitchen setup, bed spreading & closet organization"
      ]}
      destinationsList={[
        "Westlands",
        "Kilimani",
        "Kileleshwa",
        "Kasavani / Kasarani",
        "South B & South C",
        "Roysambu & Thika Road"
      ]}
      formId="nairobi-quote-form"
      heroImage="/Images/Swift Movers Truck.jpeg"
    />
  );
}