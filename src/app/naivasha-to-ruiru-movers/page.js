import RouteLandingPage from "@/components/RouteLandingPage";

export const metadata = {
  title: "Naivasha to Ruiru Movers | Residential & Apartment Shifting — Swift Movers",
  description: "Trusted movers from Naivasha to Ruiru. Careful packing, loading, and transport for apartments, gated estates, and family homes moving from Naivasha to Ruiru."
};

export default function Page() {
  return (
    <RouteLandingPage
      heroImage="/Images/Swift Movers Team Loading Lorry.jpeg"
      origin="Naivasha"
      destination="Ruiru"
      headline="Movers From Naivasha to Ruiru"
      subheadline="Organized relocation from Naivasha to Ruiru apartments, gated communities, and homes with protective wrapping and room-by-room placement."
      corridorSummary="Relocating from Naivasha to Ruiru involves estate access rules, stairs or lifts, and highway transit. We map out your pickup and drop-off floors in advance so moving day runs smoothly."
      highlights={[
    "Protective blanket and wrap coverage for bulky household items",
    "Ideal for apartments, gated courts, maisonettes, and family moves",
    "Clear item checklist for beds, sofas, fridges, and electronics",
    "Easy post-submission WhatsApp handoff to share item photos or video"
      ]}
      destinationsList={[
    "Ruiru Town & Membley",
    "Kamakis & Bypass Area",
    "Tatu City Environs",
    "Githurai / Kimbo Corridor",
    "Kahawa Sukari / Wendani Border",
    "Ruiru Gated Estates"
      ]}
      formId="naivasha-ruiru-quote-form"
    />
  );
}


