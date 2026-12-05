import RouteLandingPage from "@/components/RouteLandingPage";

export const metadata = {
  title: "Naivasha to Nakuru Movers | Fast Inter-Town Relocation — Swift Movers",
  description: "Fast, careful house and office movers from Naivasha to Nakuru. Reliable inter-town shifting across Nakuru County with protective wrapping and floor-to-floor service."
};

export default function Page() {
  return (
    <RouteLandingPage
      heroImage="/Images/Swift Movers Truck 1.jpeg"
      origin="Naivasha"
      destination="Nakuru"
      headline="Movers From Naivasha to Nakuru"
      subheadline="Dependable inter-town moving between Naivasha and Nakuru for families, apartments, and businesses requiring careful handling and punctual arrival."
      corridorSummary="Moving between Naivasha and Nakuru is one of our frequent regional routes. We size the truck and crew to your bedrooms, appliances, and floor levels for a straightforward move."
      highlights={[
    "Direct inter-town scheduling between Naivasha and Nakuru",
    "Careful handling of beds, wardrobes, fridges, and fragile items",
    "Support for ground-floor compounds, walk-ups, and lift apartments",
    "Quick quote confirmation via phone or WhatsApp on 0113 769 913"
      ]}
      destinationsList={[
    "Milimani & Section 58",
    "Naka & Pipeline",
    "Kiamunyi & Lanet",
    "London & Shabab",
    "Barnabas & Njoro Road",
    "Nakuru Town & Industrial"
      ]}
      formId="naivasha-nakuru-quote-form"
    />
  );
}


