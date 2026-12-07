export const SITE_CONFIG = {
  businessName: "Swift Relocation Movers",
  shortName: "Swift Movers",
  domain: "https://swiftmovers.co.ke",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "0113 769 913",
  phoneInternational: "+254113769913",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "swift.movers.nvs@gmail.com",
  gbpLocation: "Naivasha, Nakuru County, Kenya",
  foundingYear: "2023",
  yearsExperience: 3,
  completedMoves: 191,
  estateMoves: {
    greenPark: 7,
    villaView: 23,
    panda: 13
  },
  crewSummary: "10-person crew (8 men, 2 women)",
  hoursLabel: "Monday to Saturday, 24 hours"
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

const SHARED_GATE_PASS_PARAGRAPHS = [
  "Our truck needs a gate pass to enter __ESTATE__. The client approves the gate pass and confirms our arrival with the security officer before move day. At the gate, the pass, permit and security check takes about 5 minutes, and our entry and exit times are recorded. Send us your move date and preferred arrival time, and let the security officer know we're coming, so the truck isn't held at the gate."
];

const SHARED_GATE_FAQS = [
  {
    q: "Do I need a gate pass for the moving truck?",
    a: "Yes. You, as the client, approve the gate pass and inform the security officer in advance. We handle the rest on arrival."
  },
  {
    q: "How long does gate clearance take?",
    a: "About 5 minutes for the pass, permit and security check. Entry and exit times are recorded."
  }
];

export const FEATURED_ESTATE_PAGES = [
  {
    slug: "green-park",
    name: "Green Park",
    moveCount: SITE_CONFIG.estateMoves.greenPark,
    metaTitle: "House Movers in Green Park, Naivasha | Swift Movers",
    metaDescription:
      "House movers in Green Park, Naivasha for bungalows, guest houses and mansionettes. Packing, loading, assembly and room setup. Call 0113 769 913.",
    h1: "House Movers in Green Park, Naivasha",
    subheading:
      "Careful packing, protective wrapping and full room setup for homes in Green Park.",
    intro:
      "Moving in or out of Green Park? Swift Relocation Movers handles the whole job: packing, disassembly, loading, transport, offloading, reassembly and arranging your rooms. We've completed 7 moves in Green Park and plan each one around the estate's gate pass process.",
    whatWeHandle: [
      "Moves for bungalows, guest houses and mansionettes",
      "Protective wrapping for glass dining tables, TVs, art, mattresses and other high-value items",
      "Bed, wardrobe and modular furniture disassembly and reassembly",
      "Room setup on arrival: beds spread, curtains hung, kitchen and wardrobe organised",
      "Delivery of newly bought shop furniture to your Green Park home",
      "Two-way moves between Green Park and Nairobi, Nakuru and other towns"
    ],
    gatePassParagraphs: [
      SHARED_GATE_PASS_PARAGRAPHS[0].replaceAll("__ESTATE__", "Green Park"),
      "When you request a quote, tell us the number of rooms, floors and stairs, and any large items such as sofa sets, so we send the right vehicle and crew."
    ],
    faqs: [
      {
        q: "How much does it cost to move house in Green Park?",
        a: "The price depends on house size, floors and stairs, distance, packing needs and the vehicle required. Send your details and we'll quote before move day."
      },
      SHARED_GATE_FAQS[0],
      SHARED_GATE_FAQS[1],
      {
        q: "Can you move furniture only?",
        a: "Yes, single items or selected furniture, including shop purchases."
      },
      {
        q: "Do you move from Green Park to Nairobi?",
        a: "Yes. We run two-way routes between Naivasha and Nairobi."
      }
    ],
    ctaText: "Call or WhatsApp 0113 769 913 for a free quote in Green Park."
  },
  {
    slug: "villa-view",
    name: "Villa View",
    moveCount: SITE_CONFIG.estateMoves.villaView,
    metaTitle: "House Movers in Villa View, Naivasha | Swift Movers",
    metaDescription:
      "Villa View house movers in Naivasha with 23 moves done. Packing, wrapping, furniture transport and room setup. Call 0113 769 913.",
    h1: "House Movers in Villa View, Naivasha",
    subheading:
      "Floor and doorway protection, careful handling, and your rooms arranged on arrival.",
    intro:
      "Swift Relocation Movers has completed 23 moves in Villa View. We pack and wrap your belongings, protect floors, walls and doorways during loading, transport everything safely, and arrange your rooms at the other end.",
    whatWeHandle: [
      "Moves for bungalows, guest houses and mansionettes",
      "Floor, wall and doorway protection during loading and offloading",
      "Wrapping for electronics, glassware, mattresses and new shop furniture",
      "Disassembly and reassembly of beds, wardrobes and other furniture",
      "Full room arrangement on arrival",
      "Moves within Villa View, to other Naivasha estates, or to Nairobi, Nakuru, Kiambu and other towns"
    ],
    gatePassParagraphs: [
      SHARED_GATE_PASS_PARAGRAPHS[0].replaceAll("__ESTATE__", "Villa View"),
      "The earlier you share your floor levels, stairs and large items, the better we can match the vehicle and crew."
    ],
    faqs: [
      {
        q: "How much does it cost to move house in Villa View?",
        a: "It depends on size, floors, distance, packing and vehicle. Share your details and we'll confirm a quote."
      },
      {
        q: "Do you protect floors and walls?",
        a: "Yes, floors, walls and doorways during loading and offloading."
      },
      {
        q: "Can you deliver furniture I bought from a shop?",
        a: "Yes. We wrap, transport and place it in the right room."
      },
      SHARED_GATE_FAQS[0],
      SHARED_GATE_FAQS[1]
    ],
    ctaText: "Moving in or out of Villa View? Call or WhatsApp 0113 769 913."
  },
  {
    slug: "panda",
    name: "Panda",
    moveCount: SITE_CONFIG.estateMoves.panda,
    metaTitle: "House Movers in Panda, Naivasha | Swift Movers",
    metaDescription:
      "House movers in Panda, Naivasha for bungalows, guest houses and mansionettes. 13 moves done. Call 0113 769 913.",
    h1: "House Movers in Panda, Naivasha",
    subheading:
      "Full packing, careful loading and room-by-room setup for homes in Panda.",
    intro:
      "Looking for movers in Panda, Naivasha? We've completed 13 moves in Panda, covering bungalows, guest houses and mansionettes. Our crew wraps, disassembles, loads, transports, offloads and sets up each room, whether you're moving within Panda or across Kenya.",
    whatWeHandle: [
      "Multi-layer wrapping for appliances, leather and fabric sofas, and glass items",
      "Disassembly and reassembly of beds, wardrobes and modular furniture",
      "Same-compound and same-building moves",
      "Delivery of newly bought furniture",
      "Two-way highway moves to Nairobi, Nakuru and other towns"
    ],
    gatePassParagraphs: [
      SHARED_GATE_PASS_PARAGRAPHS[0].replaceAll("__ESTATE__", "Panda"),
      "For homes with several rooms, tell us the room count, floors and large items so we plan the right crew size."
    ],
    faqs: [
      {
        q: "How much does it cost to move house in Panda?",
        a: "It depends on size, stairs, distance, packing and vehicle. We confirm a quote before move day."
      },
      {
        q: "Do you disassemble and assemble furniture?",
        a: "Yes, beds, wardrobes and modular furniture."
      },
      {
        q: "Can you move me out of Naivasha from Panda?",
        a: "Yes. We cover Nairobi, Nakuru and other routes."
      },
      SHARED_GATE_FAQS[0],
      SHARED_GATE_FAQS[1]
    ],
    ctaText: "Call or WhatsApp 0113 769 913 for a free quote in Panda."
  }
];

export const GENERAL_NAIVASHA_AREAS = [
  "Lake View",
  "Milimani",
  "Mirera",
  "Karagita",
  "Kayole",
  "Kihoto",
  "Longonot",
  "Kanjo",
  "Maili Mbili",
  "Musaka",
  "High Peak",
  "Naivasha Town",
  "Moi South Lake",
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
      "Packing, disassembly, careful wrapping, loading, transport, offloading, assembly, and room arranging for bedsitters, apartments, mansionettes, and family homes.",
    fullDescription:
      "Complete door-to-door house relocation across Naivasha estates and two-way routes across Kenya. We wrap fragile items, disassemble beds and large furniture, secure loads in our moving trucks, offload carefully, and arrange your rooms.",
    highlights: [
      "Protective wrapping for sofas, mattresses, TVs, glass, and kitchenware",
      "Disassembly and reassembly of beds and standard household furniture",
      "Room-by-room placement including bed setup, curtain fitting, and kitchen/closet organization",
      "Local moves across Naivasha estates and two-way long-distance moves across Kenya"
    ]
  },
  {
    slug: "same-building-moves",
    title: "Same-Building & Apartment Moves in Naivasha",
    linkLabel: "Same-building moves in Naivasha",
    image: "/Images/Swift Movers Team.jpeg",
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
    image: "/Images/Swift Movers Packaging.jpeg",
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