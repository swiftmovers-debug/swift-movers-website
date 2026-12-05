import RouteLandingPage from "@/components/RouteLandingPage";

export const metadata = {
  title: "Naivasha to Kiambu Movers | Home & Office Relocation — Swift Movers",
  description: "Careful movers from Naivasha to Kiambu. Reliable home, apartment, and commercial shifting from Naivasha to Kiambu town and surrounding neighborhoods."
};

export default function Page() {
  return (
    <RouteLandingPage
      heroImage="/Images/Swift Movers Team Unloading a Truck.jpeg"
      origin="Naivasha"
      destination="Kiambu"
      headline="Movers From Naivasha to Kiambu"
      subheadline="Safe, well-coordinated relocation from Naivasha to Kiambu for homes, compounds, apartments, and small offices."
      corridorSummary="Whether you are moving from Naivasha into Kiambu town or nearby residential neighborhoods, our crew wraps fragile and heavy items carefully and places them where you need them."
      highlights={[
    "Careful furniture, appliance, and glassware protection",
    "Suited for compounds, apartments, and commercial spaces",
    "Flexible scheduling tailored to your move date and access",
    "Backed by instant inquiry tracking and direct support"
      ]}
      destinationsList={[
    "Kiambu Town",
    "Riabai & Ndumberi",
    "Banana & Muchatha",
    "Kihara & Karuri",
    "Gachie & Wangige Border",
    "Limuru Road Corridor"
      ]}
      formId="naivasha-kiambu-quote-form"
    />
  );
}


