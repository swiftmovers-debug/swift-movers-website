export const SITE_CONFIG = {
  businessName: "Swift Relocation Movers",
  domain: "https://swiftmovers.co.ke",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "0113 769 913",
  phoneInternational: "+254113769913",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "swift.movers.nvs@gmail.com",
  gbpLocation: "Naivasha, Nakuru County, Kenya",
  foundingYear: "2023",
  yearsExperience: 3,
  completedMoves: 191,
  crewSummary: "10-person crew (8 men, 2 women)",
  hoursLabel: "Open Monday to Saturday, 24 hours"
};

export const CORRIDORS = [
  {
    slug: "naivasha-to-nairobi-movers",
    town: "Nairobi",
    label: "Naivasha <-> Nairobi",
    summary: "Two-way household, apartment, and office moves along the Naivasha-Nairobi highway corridor."
  },
  {
    slug: "naivasha-to-nakuru-movers",
    town: "Nakuru",
    label: "Naivasha <-> Nakuru",
    summary: "Fast two-way relocations and furniture transport between Naivasha and Nakuru."
  },
  {
    slug: "naivasha-to-ruiru-movers",
    town: "Ruiru",
    label: "Naivasha <-> Ruiru",
    summary: "Scheduled moves between Naivasha and Ruiru estates, courts, and compounds."
  },
  {
    slug: "naivasha-to-kiambu-movers",
    town: "Kiambu",
    label: "Naivasha <-> Kiambu",
    summary: "Careful two-way home, compound, and commercial moving between Naivasha and Kiambu."
  },
  {
    slug: "naivasha-to-mombasa-movers",
    town: "Mombasa",
    label: "Naivasha <-> Mombasa",
    summary: "Long-distance two-way relocations and cargo transport between Naivasha and Mombasa."
  },
  {
    slug: "naivasha-to-eldoret-movers",
    town: "Eldoret",
    label: "Naivasha <-> Eldoret",
    summary: "Rift Valley two-way house moving and transport between Naivasha and Eldoret."
  },
  {
    slug: "naivasha-to-kisumu-movers",
    town: "Kisumu",
    label: "Naivasha <-> Kisumu",
    summary: "Two-way household and office relocations linking Naivasha and Kisumu."
  },
  {
    slug: "naivasha-to-nyeri-movers",
    town: "Nyeri",
    label: "Naivasha <-> Nyeri",
    summary: "Central Kenya two-way moving and furniture transport between Naivasha and Nyeri."
  },
  {
    slug: "naivasha-to-thika-movers",
    town: "Thika",
    label: "Naivasha <-> Thika",
    summary: "Two-way residential and commercial moves between Naivasha and Thika."
  },
  {
    slug: "naivasha-to-gilgil-movers",
    town: "Gilgil",
    label: "Naivasha <-> Gilgil",
    summary: "Quick two-way house moves, furniture deliveries, and transport between Naivasha and Gilgil."
  }
];

export const LINKED_NAIVASHA_AREAS = [
  {
    slug: "lake-view",
    name: "Lake View",
    summary: "Full house moving, protective wrapping, and furniture transport across Lake View, Naivasha."
  },
  {
    slug: "milimani",
    name: "Milimani",
    summary: "Careful residential, maisonette, and compound relocations in Milimani, Naivasha."
  },
  {
    slug: "mirera",
    name: "Mirera",
    summary: "Apartment shifts, household packing, and two-way highway dispatch in Mirera, Naivasha."
  },
  {
    slug: "karagita",
    name: "Karagita",
    summary: "Reliable house moving and shop furniture delivery in Karagita, Naivasha."
  },
  {
    slug: "kayole",
    name: "Kayole",
    summary: "Bedsitter, apartment, and family home moving across Kayole, Naivasha."
  },
  {
    slug: "kihoto",
    name: "Kihoto",
    summary: "Organized apartment and household moves in Kihoto, Naivasha."
  },
  {
    slug: "longonot",
    name: "Longonot",
    summary: "Local relocations and highway corridor dispatch in Longonot, Naivasha."
  },
  {
    slug: "kanjo",
    name: "Kanjo",
    summary: "Household moving and furniture transport in Kanjo, Naivasha."
  },
  {
    slug: "maili-mbili",
    name: "Maili Mbili",
    summary: "Residential moves and transport along Maili Mbili, Naivasha."
  },
  {
    slug: "musaka",
    name: "Musaka",
    summary: "Careful home moving and furniture delivery in Musaka, Naivasha."
  },
  {
    slug: "high-peak",
    name: "High Peak",
    summary: "Residential moving and transport services in High Peak, Naivasha."
  }
];

// Additional Naivasha areas without standalone pages yet (rendered as plain badges, never self-anchors)
export const ADDITIONAL_NAIVASHA_AREAS = [
  "Naivasha Town",
  "Moi South Lake",
  "Green Park",
  "Panda",
  "Industrial Area",
  "North Lake",
  "Kabati",
  "Kinamba",
  "Karate",
  "Gituamba"
];

export const SERVICE_LANDING_PAGES = [
  {
    slug: "full-house-moving",
    title: "Full House Moving in Naivasha",
    linkLabel: "Full house moving in Naivasha",
    image: "/Images/Swift Movers Team Unloading a Truck.jpeg",
    shortDescription:
      "Packing, disassembly, careful wrapping, loading, transport, offloading, assembly, and room arranging for bedsitters, apartments, and family homes.",
    fullDescription:
      "Complete door-to-door house relocation across Naivasha estates and two-way routes across Kenya. We wrap fragile items, disassemble beds and large furniture, secure loads in our moving trucks, offload carefully, and arrange your rooms.",
    highlights: [
      "Protective wrapping for sofas, mattresses, TVs, glass, and kitchenware",
      "Disassembly and reassembly of beds and standard household furniture",
      "Room-by-room placement including bed setup, curtain hanging, and kitchen/closet organization",
      "Local moves across Naivasha estates and two-way long-distance moves across Kenya"
    ]
  },
  {
    slug: "same-building-moves",
    title: "Same-Building & Apartment Moves in Naivasha",
    linkLabel: "Same-building moves in Naivasha",
    image: "/Images/Swift Movers Team Naivasha.jpeg",
    shortDescription:
      "Fast, organized shifts within the same apartment block, court, or compound with stair and floor care from door to door.",
    fullDescription:
      "Moving upstairs, downstairs, or to another unit within the same apartment block, gated court, or residential compound in Naivasha without risking scratched walls, chipped furniture, or broken appliances.",
    highlights: [
      "Protective blankets and stretch wrap for tight staircases and doorways",
      "Safe stair carry for fridges, washing machines, cookers, and sofa sets",
      "Disassembly and reassembly for beds and wardrobes that cannot clear narrow stairwells",
      "Same-day scheduling when crew slots are open"
    ]
  },
  {
    slug: "furniture-transport",
    title: "Furniture & New Shop Furniture Transport",
    linkLabel: "Furniture & shop furniture transport",
    image: "/Images/Swift Movers Team Loading Lorry.jpeg",
    shortDescription:
      "Safe transport for existing household furniture plus newly bought sofas (such as 7-seaters), dining sets, coffee tables, and appliances from shops.",
    fullDescription:
      "Whether you are moving single household items or collecting newly bought furniture from a showroom, workshop, or appliance store in Naivasha, Nairobi, or Nakuru, we wrap, secure, and deliver straight into your living room.",
    highlights: [
      "Careful handling for 5-seater and 7-seater sofas, dining tables, coffee tables, and beds",
      "Shop-to-home pickup and placement inside your house or apartment",
      "Corner guards, blankets, and straps to prevent transit rubs",
      "Flexible pickup or box-body moving truck dispatch based on load size"
    ]
  },
  {
    slug: "packing-and-wrapping",
    title: "Packing & Wrapping Only in Naivasha",
    linkLabel: "Packing & wrapping only in Naivasha",
    image: "/Images/Swift Movers Packaging.jpeg",
    shortDescription:
      "Dedicated protective wrapping and packing for fragile items, TVs, glass, and household goods ahead of courier, storage, or personal transport.",
    fullDescription:
      "Need professional packing before putting items into storage, shipping via courier, or moving in your own vehicle? Our team brings wrapping materials and packs fragile electronics, glassware, and furniture securely.",
    highlights: [
      "Multi-layer wrapping for LED/OLED TVs, mirrors, glass dining tops, and artwork",
      "Labeled packing for kitchenware, books, clothes, and household essentials",
      "Furniture stretch-wrapping for dust and moisture protection during storage",
      "Available across all Naivasha neighborhoods"
    ]
  },
  {
    slug: "office-relocation",
    title: "Office & Commercial Relocation",
    linkLabel: "Office & commercial relocation",
    image: "/Images/Swift Movers Team Packing Items.jpeg",
    shortDescription:
      "Structured moves for offices, shops, and business premises across Naivasha and Kenya-wide corridors with minimal downtime.",
    fullDescription:
      "Relocating offices, clinics, retail shops, or commercial workspaces in Naivasha or between towns with labeled workstations, electronics wrapping, and coordinated after-hours or weekend windows.",
    highlights: [
      "Labeled packing for desks, ergonomic chairs, filing cabinets, and archives",
      "Protective wrapping for monitors, printers, POS terminals, and servers",
      "Scheduled moves Monday to Saturday to reduce business interruption",
      "Two-way commercial transport between Naivasha, Nairobi, Nakuru, and beyond"
    ]
  },
  {
    slug: "container-and-flatbed-transport",
    title: "Container & Hydraulic Flatbed Transport",
    linkLabel: "Container & hydraulic flatbed transport",
    image: "/Images/Swift Movers Truck.jpeg",
    shortDescription:
      "Container transport using flatbeds equipped with a hydraulic lift to load containers onto the flatbed, plus pickups, lorries, and general goods haulage.",
    fullDescription:
      "Specialized container transport using flatbed trucks fitted with a hydraulic lift to lift and load containers onto the flatbed safely, alongside pickups and lorries for commercial cargo, building materials, and bulk goods.",
    highlights: [
      "Flatbed trucks with hydraulic lift capability for loading and offloading containers",
      "Point-to-point transport across Naivasha Industrial Area and Kenya-wide highways",
      "Pickups and box trucks available for smaller commercial or household cargo",
      "Direct dispatch coordination via 0113 769 913"
    ]
  }
];