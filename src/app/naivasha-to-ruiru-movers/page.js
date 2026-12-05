import RouteLandingPage from "@/components/RouteLandingPage";

export const metadata = {
  title: "Movers From Naivasha to Ruiru | Swift Relocation Movers",
  description:
    "Organized relocation from Naivasha to Ruiru estates, apartments, and compounds with full packing, transport, and room arrangement."
};

export default function NaivashaToRuiruMoversPage() {
  return (
    <RouteLandingPage
      origin="Naivasha"
      destination="Ruiru"
      headline="Movers From Naivasha to Ruiru"
      subheadline="Organized relocation from Naivasha to Ruiru estates, apartments, and compounds with full packing, transport, and room arrangement."
      corridorSummary="Relocating from Naivasha to Ruiru requires smooth timing into residential courts, apartments, and gated estates. Our crew manages wrapping, packing, loading, transport, and move-in setup."
      highlights={[
        "Suited for Ruiru apartments, townhomes, and family compounds",
        "Organized boxing and room labeling for stress-free unpacking",
        "Move-in arranging support including curtain fitting, kitchen layout, bed spreading & closet arrangement"
      ]}
      destinationsList={[
        "Ruiru Town",
        "Membley",
        "Kamakis",
        "Tatu City Environs",
        "Kimbo",
        "Bypass Corridor"
      ]}
      formId="ruiru-quote-form"
      heroImage="/Images/Swift Movers Team Loading Lorry.jpeg"
    />
  );
}