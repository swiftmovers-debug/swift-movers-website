import RouteLandingPage from "@/components/RouteLandingPage";

export const metadata = {
  title: "Movers From Naivasha to Nakuru | Swift Relocation Movers",
  description:
    "Fast, structured house and office moving from Naivasha to Nakuru along the Rift Valley corridor with careful packing and room setup."
};

export default function NaivashaToNakuruMoversPage() {
  return (
    <RouteLandingPage
      origin="Naivasha"
      destination="Nakuru"
      headline="Movers From Naivasha to Nakuru"
      subheadline="Fast, structured house and office moving from Naivasha to Nakuru along the Rift Valley corridor with careful packing and room setup."
      corridorSummary="Moving between Naivasha and Nakuru is a direct highway run—we make sure your household goods, fragile items, and furniture are wrapped, loaded securely, and placed in the right rooms on arrival."
      highlights={[
        "Direct Naivasha to Nakuru scheduling for homes and offices",
        "Careful wrapping and loading to prevent shifting in transit",
        "Room-by-room placement plus curtain fitting, kitchen setup, bed spreading & closet arrangement on request"
      ]}
      destinationsList={[
        "Nakuru CBD",
        "Milimani",
        "Section 58",
        "Kiamunyi",
        "Lanet",
        "Njoro & Pipeline"
      ]}
      formId="nakuru-quote-form"
      heroImage="/Images/Swift Movers Truck 1.jpeg"
    />
  );
}