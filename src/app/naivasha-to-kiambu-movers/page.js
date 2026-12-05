import RouteLandingPage from "@/components/RouteLandingPage";

export const metadata = {
  title: "Movers From Naivasha to Kiambu | Swift Relocation Movers",
  description:
    "Safe, well-coordinated relocation from Naivasha to Kiambu for homes, compounds, apartments, and small offices."
};

export default function NaivashaToKiambuMoversPage() {
  return (
    <RouteLandingPage
      origin="Naivasha"
      destination="Kiambu"
      headline="Movers From Naivasha to Kiambu"
      subheadline="Safe, well-coordinated relocation from Naivasha to Kiambu for homes, compounds, apartments, and small offices."
      corridorSummary="Whether moving from Naivasha into Kiambu town or nearby residential neighborhoods, our crew wraps fragile and heavy items carefully and sets them up where you need them."
      highlights={[
        "Careful furniture, appliance, and glassware protection",
        "Suited for compounds, apartments, and commercial spaces",
        "Optional curtain fitting, kitchen arrangement, bed spreading & closet setup"
      ]}
      destinationsList={[
        "Kiambu Town",
        "Banana",
        "Ridgeways / Northern Bypass",
        "Gachie",
        "Limuru Road",
        "Ndumberi"
      ]}
      formId="kiambu-quote-form"
      heroImage="/Images/Swift Movers Team Unloading a Truck.jpeg"
    />
  );
}