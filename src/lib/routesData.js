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
  completedMoves: 254,
  localMoves: 63,
  estateMoves: {
    greenPark: 7,
    villaView: 23,
    panda: 13
  },
  crewSummary: "10-person crew (8 men, 2 women)",
  hoursLabel: "Monday to Saturday, 24 hours"
};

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

const SHARED_GATE_PASS_PARAGRAPHS = [
  "Many gated estates and apartments around __ESTATE__ require gate passes, advance security notification, or designated moving windows for trucks and crew. Share your move date, estimated arrival window, and any management or landlord rules when booking so we can coordinate smoothly.",
  "When you request a quote, tell us the number of rooms, floors and stairs, and any large items such as sofa sets, beds, wardrobes, fridges, or office equipment. That helps us assign the right vehicle and crew size before move day."
];

export const MOVE_TIME_BENCHMARKS = {
  averageTruckSpeedKmh: 60,
  packAndLoadHours: {
    oneBedroom: "~1.5 hrs",
    twoBedroom: "~2.5 hrs",
    threeBedroom: "~3 hrs"
  },
  variables:
    "Actual duration depends on floor level, stairway layout, truck access and parking distance, and highway traffic.",
  settledValueSummary:
    "We focus on saving your time and leaving your home ready for normal daily life—clothes arranged in the closet, shoes on the shoe rack, kitchenware placed in kitchen cabinets, beds spread, and curtains fitted so you do not have to adjust a single thing.",
  nakuruCaseStudy: {
    title: "Real Move Breakdown: Villa View (Naivasha) to Nakuru (2-Bedroom)",
    breakdown:
      "2 hrs packing, boxing, wrapping & loading + 3 hrs in heavy traffic + 2 hrs unpacking & arranging = 7 hrs total from start to a settled, move-in-ready home.",
    detail:
      "At a ~60 km/h average truck speed, open ~70-75 km highway transit takes ~1.2-1.25 hrs, while heavy traffic extends the drive—still delivering a complete setup where closets, shoe racks, kitchen cabinets, beds, and curtains are in place for daily life."
  }
};

export const CORRIDORS = [
  {
    slug: "naivasha-to-nairobi-movers",
    town: "Nairobi",
    label: "Naivasha <-> Nairobi",
    metaTitle: "Naivasha to Nairobi Movers (Two-Way) | House & Office Moving",
    metaDescription: "Naivasha to Nairobi and Nairobi to Naivasha movers (47 moves completed). Same-day enclosed trucks, 4-8 crew, standard 1-3BR apartment starting rates from KES 24,550.",
    lastUpdated: "2026-12-09",
    shortAnswer: "Swift Relocation Movers runs same-day two-way house and office moves between Naivasha and Nairobi (~95-100 km, ~2-2.5 hrs) with 4-8 crew and boxed enclosed Dyna, 403, Canter, or FH trucks. Standard apartments start from KES 24,550 (1BR), KES 26,950 (2BR), and KES 29,850 (3BR). Paid via M-Pesa, Mon-Sat, 24 hours.",
    facts: {
      movesCompleted: 47,
      distance: "~95-100 km",
      driveTime: "~2-2.5 hours",
      usualCustomer: "1 Bedroom and 2 Bedroom houses (plus standard 3BR apartments & offices)",
      vehicleAndCrew: "4-8 crew members; boxed & enclosed Dyna, 403, Canter, or FH",
      scheduleType: "Same Day",
      returnLeg: "Works the same both ways (Naivasha <-> Nairobi)",
      startingPrices: "Standard 1BR from KES 24,550 | 2BR from KES 26,950 | 3BR from KES 29,850"
    },
    summary: "Two-way house, apartment, and office moves between Naivasha and Nairobi with protective wrapping and room arrangement on arrival. Flatbed with hydraulic lift transport is provided in Naivasha.",
    highlights: [
      "47 Moves Completed on Route",
      "Same-Day Enclosed Truck & 4-8 Crew",
      "1BR From KES 24,550 | 2BR From KES 26,950",
      "M-Pesa | Mon-Sat, 24 Hours"
    ],
    scenarios: [
      {
        title: "Apartment & Family Transfers Both Ways",
        detail: "Designed for 1-bedroom and 2-bedroom houses—as well as standard 3-bedroom apartments—moving out of Naivasha or relocating back from Nairobi with beds spread, curtains fitted, and kitchen, sitting area, and bedrooms arranged."
      },
      {
        title: "Estate, Lift & Parking Coordination",
        detail: "Handles Nairobi apartments and gated estates where lift booking, loading bay access, visitor/gate clearance, or tight parking affects offloading speed."
      }
    ],
    destinationAreas: [
      "Fedha", "Westlands", "Embakasi", "Ngara", "Wangige", "Uthiru", "Kilimani", "Kileleshwa",
      "Lavington", "Karen", "Lang'ata", "South B", "South C", "Nairobi West", "Syokimau",
      "Mlolongo", "Donholm", "Buruburu", "Umoja", "Kahawa West", "Roysambu", "Zimmerman",
      "Kasarani", "Mirema", "Parklands", "Ngong Road", "Dagoretti", "Kinoo", "Mountain View",
      "Runda", "Muthaiga", "Rosslyn", "Gigiri"
    ],
    routeConditions: "Covering roughly 95-100 km in about 2-2.5 hours, early loading helps avoid highway bottlenecks and estate peak hours so our 4-8 crew can wrap, transport in boxed enclosed trucks, and set up rooms in daylight. Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha.",
    priceDrivers: "Standard apartment starting rates begin at KES 24,550 (1 Bedroom), KES 26,950 (2 Bedroom), and KES 29,850 (3 Bedroom), adjusted by total item volume, truck size (Dyna, 403, Canter, or FH), stairs/lifts, and exact pickup/drop-off points.",
    proof: {
      movesCompleted: 47,
      jobNote: "47 completed moves along the Naivasha-Nairobi corridor using 4-8 crew members and boxed enclosed trucks, with identical two-way handling and M-Pesa settlement."
    },
    whatWeHandle: [
      "Two-way moves between Naivasha and Nairobi for 1-3BR homes, apartments, and offices",
      "Protective wrapping before transit in boxed & enclosed Dyna, 403, Canter, or FH trucks",
      "Room setup on arrival: spreading beds, fitting curtains, and arranging kitchen, sitting area, and bedrooms"
    ],
    faqs: [
      {
        q: "How much does a standard move between Naivasha and Nairobi start at?",
        a: "For standard apartments, starting rates are KES 24,550 for a 1-bedroom, KES 26,950 for a 2-bedroom, and KES 29,850 for a 3-bedroom, depending on items and access."
      },
      {
        q: "Is the Naivasha-Nairobi move same-day in both directions?",
        a: "Yes. It is a ~95-100 km (~2-2.5 hour) same-day move with 4-8 crew members and works the same whether moving from Naivasha to Nairobi or Nairobi to Naivasha."
      },
      {
        q: "Are TV mounting, DSTV, internet, solar, or flood lights included?",
        a: "No—those installations are not included in the homepage moving package, though we can help organize them within Naivasha."
      }
    ],
    related: [
      { href: "/naivasha-to-kiambu-movers", label: "Naivasha <-> Kiambu Movers" },
      { href: "/naivasha-to-ruiru-movers", label: "Naivasha <-> Ruiru Movers" },
      { href: "/naivasha-to-gilgil-movers", label: "Naivasha <-> Gilgil Movers" },
      { href: "/services/house-and-office-moving", label: "House & Office Moving Service" }
    ]
  },
  {
    slug: "naivasha-to-nakuru-movers",
    town: "Nakuru",
    label: "Naivasha <-> Nakuru",
    metaTitle: "Naivasha to Nakuru Movers (Two-Way) | Rift Valley Moving",
    metaDescription: "Naivasha to Nakuru and Nakuru to Naivasha movers (32 moves completed). Same-day enclosed trucks, ~70-75 km / ~1.5 hrs, standard 1-3BR apartment rates from KES 22,550.",
    lastUpdated: "2026-12-09",
    shortAnswer: "Swift Relocation Movers handles same-day two-way moves between Naivasha and Nakuru (~70-75 km, ~1.5 hrs) with 4-8 crew and boxed enclosed Dyna, 403, Canter, or FH trucks. Standard apartments start from KES 22,550 (1BR), KES 24,950 (2BR), and KES 27,850 (3BR). M-Pesa accepted, Mon-Sat, 24 hours.",
    facts: {
      movesCompleted: 32,
      distance: "~70-75 km",
      driveTime: "~1.5 hours",
      usualCustomer: "1 Bedroom and 2 Bedroom houses (plus standard 3BR apartments)",
      vehicleAndCrew: "4-8 crew members; boxed & enclosed Dyna, 403, Canter, or FH",
      scheduleType: "Same Day",
      returnLeg: "Works the same both ways (Naivasha <-> Nakuru)",
      startingPrices: "Standard 1BR from KES 22,550 | 2BR from KES 24,950 | 3BR from KES 27,850"
    },
    summary: "Same-day two-way residential moves and household transport between Naivasha and Nakuru with protective wrapping and room arrangement.",
    highlights: [
      "32 Moves Completed on Route",
      "~70-75 km / ~1.5 Hrs Same-Day Move",
      "1BR From KES 22,550 | 2BR From KES 24,950",
      "M-Pesa | Mon-Sat, 24 Hours"
    ],
    scenarios: [
      {
        title: "Rift Valley 1BR & 2BR House Shifts",
        detail: "Built around 1-bedroom and 2-bedroom household relocations (plus standard 3-bedroom apartments) between Naivasha and Nakuru estates."
      },
      {
        title: "Direct Same-Day Setup",
        detail: "With ~1.5 hours transit time on the ~70-75 km corridor, loading and room arrangement—spreading beds, fitting curtains, and setting up living and kitchen spaces—can happen smoothly on the same day."
      }
    ],
    destinationAreas: [
      "Milimani", "Section 58", "Naka", "Whitehouse", "Lanet", "Free Area", "Pipeline",
      "Barnabas", "London", "Kiamunyi", "Kabarak", "Olive Inn", "Shaabab", "Racecourse",
      "Ngata", "Salgaa", "Njoro", "Molo", "Subukia"
    ],
    routeConditions: "Roughly 70-75 km (~1.5 hours) along the Rift Valley highway, with crew sizing (4-8 members) and truck choice (Dyna, 403, Canter, or FH) matched to house size and estate access. Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha.",
    priceDrivers: "Standard apartment starting prices are KES 22,550 (1 Bedroom), KES 24,950 (2 Bedroom), and KES 27,850 (3 Bedroom), shaped by load size, truck type, stairs or tight lanes, and distance from the main road.",
    proof: {
      movesCompleted: 32,
      jobNote: "32 completed moves between Naivasha and Nakuru with 4-8 crew members, enclosed trucks, and consistent same-day two-way service."
    },
    whatWeHandle: [
      "Two-way moves between Naivasha and Nakuru for 1-3BR standard apartments and houses",
      "Protective wrapping and boxed enclosed transport (Dyna, 403, Canter, or FH)",
      "Spreading beds, fitting curtains, and arranging kitchen, sitting area, and bedrooms"
    ],
    faqs: [
      {
        q: "What are the starting prices for a standard Naivasha-Nakuru apartment move?",
        a: "Starting prices for standard apartments are KES 22,550 for a 1-bedroom, KES 24,950 for a 2-bedroom, and KES 27,850 for a 3-bedroom."
      },
      {
        q: "How long does the drive between Naivasha and Nakuru take?",
        a: "It is roughly 70-75 km and about 1.5 hours of driving, operated as a same-day move in both directions."
      },
      {
        q: "Are TV mounting, internet, DSTV, solar, or flood lights part of the homepage package?",
        a: "No—those installations are not included in the homepage moving package, though we can help organize them within Naivasha."
      }
    ],
    related: [
      { href: "/naivasha-to-gilgil-movers", label: "Naivasha <-> Gilgil Movers" },
      { href: "/naivasha-to-eldoret-movers", label: "Naivasha <-> Eldoret Movers" },
      { href: "/naivasha-to-nairobi-movers", label: "Naivasha <-> Nairobi Movers" },
      { href: "/services/house-and-office-moving", label: "House & Office Moving Service" }
    ]
  },
  {
    slug: "naivasha-to-gilgil-movers",
    town: "Gilgil",
    label: "Naivasha <-> Gilgil",
    metaTitle: "Naivasha to Gilgil Movers (Two-Way) | Fast Local Corridor",
    metaDescription: "Naivasha to Gilgil and Gilgil to Naivasha movers (17 moves completed). ~30 km / ~35-45 mins same-day enclosed trucks, standard 1-3BR apartment rates from KES 20,350.",
    lastUpdated: "2026-12-09",
    shortAnswer: "Swift Relocation Movers provides same-day two-way moves between Naivasha and Gilgil (~30 km, ~35-45 mins) with 4-8 crew and boxed enclosed Dyna, 403, Canter, or FH trucks. Standard apartments start from KES 20,350 (1BR), KES 22,550 (2BR), and KES 25,550 (3BR). Paid via M-Pesa, Mon-Sat, 24 hours.",
    facts: {
      movesCompleted: 17,
      distance: "~30 km",
      driveTime: "~35-45 minutes",
      usualCustomer: "1 Bedroom and 2 Bedroom houses (plus standard 3BR apartments)",
      vehicleAndCrew: "4-8 crew members; boxed & enclosed Dyna, 403, Canter, or FH",
      scheduleType: "Same Day",
      returnLeg: "Works the same both ways (Naivasha <-> Gilgil)",
      startingPrices: "Standard 1BR from KES 20,350 | 2BR from KES 22,550 | 3BR from KES 25,550"
    },
    summary: "Quick same-day two-way moves between Naivasha and Gilgil with protective wrapping and room arrangement.",
    highlights: [
      "17 Moves Completed on Route",
      "~30 km / ~35-45 Mins Quick Turnaround",
      "1BR From KES 20,350 | 2BR From KES 22,550",
      "M-Pesa | Mon-Sat, 24 Hours"
    ],
    scenarios: [
      {
        title: "Short-Distance 1BR & 2BR Moves",
        detail: "Ideal for 1-bedroom and 2-bedroom houses—or standard 3-bedroom apartments—moving between Naivasha and Gilgil on a fast ~35-45 minute hop."
      },
      {
        title: "Two-Way Flexibility",
        detail: "Whether moving out of Gilgil into Naivasha or heading from Naivasha to Gilgil or Elementaita, the same crew and boxed enclosed truck standards apply."
      }
    ],
    destinationAreas: [
      "Gilgil Town", "Elementaita", "Kikopey", "Kasambara", "Kambi Somali",
      "Teacher's Estate", "Karunga", "Eburru", "Marula", "Malewa"
    ],
    routeConditions: "About 30 km (~35-45 minutes) connecting Naivasha and Gilgil, making same-day loading and room setup straightforward when access and parking are clear. Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha.",
    priceDrivers: "Standard apartment starting prices are KES 20,350 (1 Bedroom), KES 22,550 (2 Bedroom), and KES 25,550 (3 Bedroom), varying with household volume, truck choice, and stairs or interior plot access.",
    proof: {
      movesCompleted: 17,
      jobNote: "17 completed moves on the Naivasha-Gilgil route with 4-8 crew members and enclosed transport."
    },
    whatWeHandle: [
      "Same-day two-way moves between Naivasha and Gilgil for 1-3BR standard apartments and houses",
      "Protective wrapping and boxed enclosed transport (Dyna, 403, Canter, or FH)",
      "Spreading beds, fitting curtains, and arranging rooms on arrival"
    ],
    faqs: [
      {
        q: "How much does a standard move between Naivasha and Gilgil start from?",
        a: "Standard apartment moves start from KES 20,350 (1 Bedroom), KES 22,550 (2 Bedroom), and KES 25,550 (3 Bedroom)."
      },
      {
        q: "How far and how fast is the Naivasha to Gilgil move?",
        a: "It is roughly 30 km and about 35-45 minutes of driving, handled same-day in both directions."
      },
      {
        q: "Are TV mounting, internet, DSTV, solar, or flood lights included?",
        a: "Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha."
      }
    ],
    related: [
      { href: "/naivasha-to-nakuru-movers", label: "Naivasha <-> Nakuru Movers" },
      { href: "/naivasha-to-nairobi-movers", label: "Naivasha <-> Nairobi Movers" },
      { href: "/naivasha-to-kiambu-movers", label: "Naivasha <-> Kiambu Movers" },
      { href: "/services/house-and-office-moving", label: "House & Office Moving Service" }
    ]
  },
  {
    slug: "naivasha-to-kiambu-movers",
    town: "Kiambu",
    label: "Naivasha <-> Kiambu",
    metaTitle: "Naivasha to Kiambu Movers (Two-Way) | Home Moving",
    metaDescription: "Naivasha to Kiambu and Kiambu to Naivasha movers (39 moves completed). ~95-110 km / ~2-2.5 hrs same-day enclosed trucks, standard 1-3BR apartment rates from KES 25,650.",
    lastUpdated: "2026-12-09",
    shortAnswer: "Swift Relocation Movers operates same-day two-way moves between Naivasha and Kiambu (~95-110 km, ~2-2.5 hrs) with 4-8 crew and boxed enclosed Dyna, 403, Canter, or FH trucks. Standard apartments start from KES 25,650 (1BR), KES 27,750 (2BR), and KES 30,150 (3BR). M-Pesa accepted, Mon-Sat, 24 hours.",
    facts: {
      movesCompleted: 39,
      distance: "~95-110 km",
      driveTime: "~2-2.5 hours",
      usualCustomer: "1 Bedroom and 2, 3 Bedroom houses (standard apartments)",
      vehicleAndCrew: "4-8 crew members; boxed & enclosed Dyna, 403, Canter, or FH",
      scheduleType: "Same Day",
      returnLeg: "Works the same both ways (Naivasha <-> Kiambu)",
      startingPrices: "Standard 1BR from KES 25,650 | 2BR from KES 27,750 | 3BR from KES 30,150"
    },
    summary: "Same-day two-way moves between Naivasha and Kiambu for 1-3 bedroom homes with protective wrapping and full room setup.",
    highlights: [
      "39 Moves Completed on Route",
      "~95-110 km / ~2-2.5 Hrs Same-Day Move",
      "1BR From KES 25,650 | 2BR From KES 27,750",
      "M-Pesa | Mon-Sat, 24 Hours"
    ],
    scenarios: [
      {
        title: "1BR to 3BR Household Relocations",
        detail: "Covers 1-bedroom and 2-3 bedroom standard apartment and house moves between Naivasha and Kiambu towns and estates."
      },
      {
        title: "Room Arrangement & Curtain Fitting",
        detail: "Crew places furniture, spreads beds, fits curtains, and arranges kitchen, sitting area, and bedrooms on arrival."
      }
    ],
    destinationAreas: [
      "Kiambu Town", "Ruaka", "Runda Mumwe", "Ndumberi", "Kirigiti", "Ridgeways", "Fourways",
      "Limuru", "Tigoni", "Banana Hill", "Karuri", "Kikuyu", "Thogoto", "Ondiri", "Regen",
      "Gitaru", "Wangige", "Kabete", "Githunguri"
    ],
    routeConditions: "Roughly 95-110 km (~2-2.5 hours), with careful attention to compound/estate driveways, turning space, and weather protection during transit. Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha.",
    priceDrivers: "Standard apartment starting prices are KES 25,650 (1 Bedroom), KES 27,750 (2 Bedroom), and KES 30,150 (3 Bedroom), adjusted by item volume, truck size, stairs/access, and exact estate location.",
    proof: {
      movesCompleted: 39,
      jobNote: "39 completed moves between Naivasha and Kiambu with 4-8 crew members and enclosed truck dispatch."
    },
    whatWeHandle: [
      "Two-way moves between Naivasha and Kiambu for 1-3BR standard apartments and houses",
      "Boxed & enclosed transport (Dyna, 403, Canter, or FH) with protective wrapping",
      "Spreading beds, fitting curtains, and arranging bedrooms, sitting area, and kitchen"
    ],
    faqs: [
      {
        q: "What are the starting rates for a standard Naivasha-Kiambu move?",
        a: "Starting rates for standard apartments are KES 25,650 (1 Bedroom), KES 27,750 (2 Bedroom), and KES 30,150 (3 Bedroom)."
      },
      {
        q: "Is the Naivasha-Kiambu move same-day in both directions?",
        a: "Yes. It is ~95-110 km (~2-2.5 hours) and works the same in both directions."
      },
      {
        q: "Are TV mounting, internet, DSTV, solar, or flood lights included?",
        a: "Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha."
      }
    ],
    related: [
      { href: "/naivasha-to-ruiru-movers", label: "Naivasha <-> Ruiru Movers" },
      { href: "/naivasha-to-nairobi-movers", label: "Naivasha <-> Nairobi Movers" },
      { href: "/naivasha-to-thika-movers", label: "Naivasha <-> Thika Movers" },
      { href: "/services/house-and-office-moving", label: "House & Office Moving Service" }
    ]
  },
  {
    slug: "naivasha-to-ruiru-movers",
    town: "Ruiru",
    label: "Naivasha <-> Ruiru",
    metaTitle: "Naivasha to Ruiru Movers (Two-Way) | Estate Moving",
    metaDescription: "Naivasha to Ruiru and Ruiru to Naivasha movers (19 moves completed). ~110-115 km / ~2.5 hrs same-day enclosed trucks, standard 1-3BR apartment rates from KES 25,950.",
    lastUpdated: "2026-12-09",
    shortAnswer: "Swift Relocation Movers handles same-day two-way moves between Naivasha and Ruiru (~110-115 km, ~2.5 hrs) with 4-8 crew and boxed enclosed Dyna, 403, Canter, or FH trucks. Standard apartments start from KES 25,950 (1BR), KES 28,750 (2BR), and KES 31,550 (3BR). M-Pesa accepted, Mon-Sat, 24 hours.",
    facts: {
      movesCompleted: 19,
      distance: "~110-115 km",
      driveTime: "~2.5 hours",
      usualCustomer: "1 Bedroom and 2, 3 Bedroom houses (standard apartments)",
      vehicleAndCrew: "4-8 crew members; boxed & enclosed Dyna, 403, Canter, or FH",
      scheduleType: "Same Day",
      returnLeg: "Works the same both ways (Naivasha <-> Ruiru)",
      startingPrices: "Standard 1BR from KES 25,950 | 2BR from KES 28,750 | 3BR from KES 31,550"
    },
    summary: "Same-day two-way moves between Naivasha and Ruiru estates, courts, and homes with protective wrapping and room setup.",
    highlights: [
      "19 Moves Completed on Route",
      "~110-115 km / ~2.5 Hrs Same-Day Move",
      "1BR From KES 25,950 | 2BR From KES 28,750",
      "M-Pesa | Mon-Sat, 24 Hours"
    ],
    scenarios: [
      {
        title: "Gated Courts & Apartment Moves",
        detail: "Suited to 1-bedroom and 2-3 bedroom standard apartment moves across Ruiru estates and bypass corridors."
      },
      {
        title: "Gate & Arrival Coordination",
        detail: "Planning arrival windows ahead helps clear estate gates, parking, and room setup without delay."
      }
    ],
    destinationAreas: [
      "Membley", "Kamakis", "Eastern Bypass", "Ruiru Town", "Tatu City", "Kahawa Sukari",
      "Kahawa Wendani", "Kenyatta University (KU) Area", "Githurai 44 & 45", "Kimbo",
      "Toll Station", "Mugutha", "Juja", "Kalimoni", "Witeithie"
    ],
    routeConditions: "Approximately 110-115 km (~2.5 hours), dispatched same-day with 4-8 crew members and boxed enclosed trucks. Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha.",
    priceDrivers: "Standard apartment starting prices are KES 25,950 (1 Bedroom), KES 28,750 (2 Bedroom), and KES 31,550 (3 Bedroom), depending on load volume, truck size, stairs/floors, and estate access.",
    proof: {
      movesCompleted: 19,
      jobNote: "19 completed moves on the Naivasha-Ruiru route with 4-8 crew members and enclosed transport."
    },
    whatWeHandle: [
      "Two-way moves between Naivasha and Ruiru for 1-3BR standard apartments and houses",
      "Protective wrapping and boxed enclosed transport (Dyna, 403, Canter, or FH)",
      "Spreading beds, fitting curtains, and arranging kitchen, sitting area, and bedrooms"
    ],
    faqs: [
      {
        q: "What are the starting rates for a standard Naivasha-Ruiru apartment move?",
        a: "Starting rates for standard apartments are KES 25,950 (1 Bedroom), KES 28,750 (2 Bedroom), and KES 31,550 (3 Bedroom)."
      },
      {
        q: "How long does the Naivasha-Ruiru move take?",
        a: "It is roughly 110-115 km (~2.5 hours) and operates as a same-day move in both directions."
      },
      {
        q: "Are TV mounting, internet, DSTV, solar, or flood lights included?",
        a: "Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha."
      }
    ],
    related: [
      { href: "/naivasha-to-thika-movers", label: "Naivasha <-> Thika Movers" },
      { href: "/naivasha-to-kiambu-movers", label: "Naivasha <-> Kiambu Movers" },
      { href: "/naivasha-to-nairobi-movers", label: "Naivasha <-> Nairobi Movers" },
      { href: "/services/house-and-office-moving", label: "House & Office Moving Service" }
    ]
  },
  {
    slug: "naivasha-to-thika-movers",
    town: "Thika",
    label: "Naivasha <-> Thika",
    metaTitle: "Naivasha to Thika Movers (Two-Way) | Home Moving",
    metaDescription: "Naivasha to Thika and Thika to Naivasha movers (19 moves completed). ~130 km / ~2.5-3 hrs same-day enclosed trucks, standard 1-3BR apartment rates from KES 25,950.",
    lastUpdated: "2026-12-09",
    shortAnswer: "Swift Relocation Movers runs same-day two-way moves between Naivasha and Thika (~130 km, ~2.5-3 hrs) with 4-8 crew and boxed enclosed Dyna, 403, Canter, or FH trucks. Standard apartments start from KES 25,950 (1BR), KES 28,750 (2BR), and KES 31,550 (3BR). M-Pesa accepted, Mon-Sat, 24 hours.",
    facts: {
      movesCompleted: 19,
      distance: "~130 km",
      driveTime: "~2.5-3 hours",
      usualCustomer: "1 Bedroom and 2, 3 Bedroom houses (standard apartments)",
      vehicleAndCrew: "4-8 crew members; boxed & enclosed Dyna, 403, Canter, or FH",
      scheduleType: "Same Day",
      returnLeg: "Works the same both ways (Naivasha <-> Thika)",
      startingPrices: "Standard 1BR from KES 25,950 | 2BR from KES 28,750 | 3BR from KES 31,550"
    },
    summary: "Same-day two-way household moves between Naivasha and Thika with protective wrapping and complete room arrangement.",
    highlights: [
      "19 Moves Completed on Route",
      "~130 km / ~2.5-3 Hrs Same-Day Move",
      "1BR From KES 25,950 | 2BR From KES 28,750",
      "M-Pesa | Mon-Sat, 24 Hours"
    ],
    scenarios: [
      {
        title: "1BR to 3BR Apartment & Estate Moves",
        detail: "Built for 1-bedroom and 2-3 bedroom standard apartment moves between Naivasha and Thika neighborhoods."
      },
      {
        title: "Full Room Setup on Arrival",
        detail: "Crew offloads, spreads beds, fits curtains, and sets up living, bedroom, and kitchen spaces."
      }
    ],
    destinationAreas: [
      "Thika Town", "Makongeni", "Section 9", "Section 2", "Ngoingwa", "Landless", "Pilot",
      "Biafra", "Starehe", "Garissa Road", "Kilimambogo", "Munyu", "Gatuanyaga", "Gatundu",
      "Juja Farm", "Kenol", "Kabati"
    ],
    routeConditions: "Approximately 130 km (~2.5-3 hours), operated as a same-day two-way move with 4-8 crew members and boxed enclosed trucks. Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha.",
    priceDrivers: "Standard apartment starting prices are KES 25,950 (1 Bedroom), KES 28,750 (2 Bedroom), and KES 31,550 (3 Bedroom), shaped by item volume, truck choice, floor/stair access, and drop-off distance.",
    proof: {
      movesCompleted: 19,
      jobNote: "19 completed moves along the Naivasha-Thika corridor with 4-8 crew members and boxed enclosed transport."
    },
    whatWeHandle: [
      "Two-way moves between Naivasha and Thika for 1-3BR standard apartments and houses",
      "Protective wrapping and boxed enclosed transport (Dyna, 403, Canter, or FH)",
      "Spreading beds, fitting curtains, and arranging kitchen, sitting area, and bedrooms"
    ],
    faqs: [
      {
        q: "What are the starting prices for a standard Naivasha-Thika move?",
        a: "Starting prices for standard apartments are KES 25,950 (1 Bedroom), KES 28,750 (2 Bedroom), and KES 31,550 (3 Bedroom)."
      },
      {
        q: "How long does the drive between Naivasha and Thika take?",
        a: "It is roughly 130 km and about 2.5-3 hours, run as a same-day two-way move."
      },
      {
        q: "Are TV mounting, internet, DSTV, solar, or flood lights included?",
        a: "Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha."
      }
    ],
    related: [
      { href: "/naivasha-to-ruiru-movers", label: "Naivasha <-> Ruiru Movers" },
      { href: "/naivasha-to-kiambu-movers", label: "Naivasha <-> Kiambu Movers" },
      { href: "/naivasha-to-nyeri-movers", label: "Naivasha <-> Nyeri Movers" },
      { href: "/services/house-and-office-moving", label: "House & Office Moving Service" }
    ]
  },
  {
    slug: "naivasha-to-nyeri-movers",
    town: "Nyeri",
    label: "Naivasha <-> Nyeri",
    metaTitle: "Naivasha to Nyeri Movers (Two-Way) | Highland Moving",
    metaDescription: "Naivasha to Nyeri and Nyeri to Naivasha movers (9 moves completed). ~145-160 km / ~3-3.5 hrs same-day enclosed trucks, standard 1-3BR apartment rates from KES 36,550.",
    lastUpdated: "2026-12-09",
    shortAnswer: "Swift Relocation Movers operates same-day two-way moves between Naivasha and Nyeri (~145-160 km, ~3-3.5 hrs) with 4-8 crew and boxed enclosed Dyna, 403, Canter, or FH trucks. Standard apartments start from KES 36,550 (1BR), KES 38,750 (2BR), and KES 39,950 (3BR). M-Pesa accepted, Mon-Sat, 24 hours.",
    facts: {
      movesCompleted: 9,
      distance: "~145-160 km",
      driveTime: "~3-3.5 hours",
      usualCustomer: "1 Bedroom and 2, 3 Bedroom houses (standard apartments)",
      vehicleAndCrew: "4-8 crew members; boxed & enclosed Dyna, 403, Canter, or FH",
      scheduleType: "Same Day",
      returnLeg: "Works the same both ways (Naivasha <-> Nyeri)",
      startingPrices: "Standard 1BR from KES 36,550 | 2BR from KES 38,750 | 3BR from KES 39,950"
    },
    summary: "Same-day two-way household moves between Naivasha and Nyeri with protective wrapping and room arrangement.",
    highlights: [
      "9 Moves Completed on Route",
      "~145-160 km / ~3-3.5 Hrs Same-Day Move",
      "1BR From KES 36,550 | 2BR From KES 38,750",
      "M-Pesa | Mon-Sat, 24 Hours"
    ],
    scenarios: [
      {
        title: "1BR to 3BR Moves Across Central Highlands",
        detail: "Handles 1-bedroom and 2-3 bedroom standard apartment and house shifts between Naivasha and Nyeri towns."
      },
      {
        title: "Protected Transit & Room Setup",
        detail: "Boxed enclosed trucks shield furniture on the ~145-160 km run before our crew sets up rooms on arrival."
      }
    ],
    destinationAreas: [
      "Nyeri Town", "Ruring'u", "King'ong'o", "Skuta", "Ring Road", "Asian Quarter", "Kamakwa",
      "Kangemi (Nyeri)", "Classic", "Pembe Tatu", "Karatina", "Mweiga", "Naro Moru",
      "Othaya", "Mukurweini", "Chaka"
    ],
    routeConditions: "Approximately 145-160 km (~3-3.5 hours) on a same-day schedule, with enclosed wrapping helping protect items against cooler highland conditions and road changes. Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha.",
    priceDrivers: "Standard apartment starting prices are KES 36,550 (1 Bedroom), KES 38,750 (2 Bedroom), and KES 39,950 (3 Bedroom), influenced by household volume, truck size, access conditions, and exact town/estate stop.",
    proof: {
      movesCompleted: 9,
      jobNote: "9 completed moves on the Naivasha-Nyeri route with 4-8 crew members and enclosed truck dispatch."
    },
    whatWeHandle: [
      "Two-way moves between Naivasha and Nyeri for 1-3BR standard apartments and houses",
      "Boxed & enclosed transport (Dyna, 403, Canter, or FH) with protective wrapping",
      "Spreading beds, fitting curtains, and arranging kitchen, sitting area, and bedrooms"
    ],
    faqs: [
      {
        q: "What are the starting rates for a standard Naivasha-Nyeri move?",
        a: "Starting rates for standard apartments are KES 36,550 (1 Bedroom), KES 38,750 (2 Bedroom), and KES 39,950 (3 Bedroom)."
      },
      {
        q: "How long does the Naivasha-Nyeri move take?",
        a: "It is roughly 145-160 km (~3-3.5 hours) and runs as a same-day two-way move."
      },
      {
        q: "Are TV mounting, internet, DSTV, solar, or flood lights included?",
        a: "Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha."
      }
    ],
    related: [
      { href: "/naivasha-to-thika-movers", label: "Naivasha <-> Thika Movers" },
      { href: "/naivasha-to-kiambu-movers", label: "Naivasha <-> Kiambu Movers" },
      { href: "/naivasha-to-nakuru-movers", label: "Naivasha <-> Nakuru Movers" },
      { href: "/services/house-and-office-moving", label: "House & Office Moving Service" }
    ]
  },
  {
    slug: "naivasha-to-eldoret-movers",
    town: "Eldoret",
    label: "Naivasha <-> Eldoret",
    metaTitle: "Naivasha to Eldoret Movers (Two-Way) | Long-Haul Moving",
    metaDescription: "Naivasha to Eldoret and Eldoret to Naivasha movers (3 moves completed). ~230 km / ~4-4.5 hrs same-day enclosed trucks, standard 1-3BR apartment rates from KES 41,750.",
    lastUpdated: "2026-12-09",
    shortAnswer: "Swift Relocation Movers runs same-day two-way moves between Naivasha and Eldoret (~230 km, ~4-4.5 hrs) with 4-8 crew and boxed enclosed Dyna, 403, Canter, or FH trucks. Standard apartments start from KES 41,750 (1BR), KES 43,850 (2BR), and KES 45,950 (3BR). M-Pesa accepted, Mon-Sat, 24 hours.",
    facts: {
      movesCompleted: 3,
      distance: "~230 km",
      driveTime: "~4-4.5 hours",
      usualCustomer: "1 Bedroom and 2, 3 Bedroom houses (standard apartments)",
      vehicleAndCrew: "4-8 crew members; boxed & enclosed Dyna, 403, Canter, or FH",
      scheduleType: "Same Day",
      returnLeg: "Works the same both ways (Naivasha <-> Eldoret)",
      startingPrices: "Standard 1BR from KES 41,750 | 2BR from KES 43,850 | 3BR from KES 45,950"
    },
    summary: "Same-day two-way moves between Naivasha and Eldoret with protective wrapping and room arrangement.",
    highlights: [
      "3 Moves Completed on Route",
      "~230 km / ~4-4.5 Hrs Same-Day Move",
      "1BR From KES 41,750 | 2BR From KES 43,850",
      "M-Pesa | Mon-Sat, 24 Hours"
    ],
    scenarios: [
      {
        title: "Rift Valley to North Rift Relocations",
        detail: "Designed for 1-bedroom and 2-3 bedroom standard apartment and house transfers between Naivasha and Eldoret."
      },
      {
        title: "Two-Way Same-Day Execution",
        detail: "Handles moves in either direction with boxed enclosed trucks and room setup on arrival."
      }
    ],
    destinationAreas: [
      "Elgon View", "Kapsoya", "Pioneer", "Langas", "Annex", "Action", "Munyaka", "Kimumu",
      "Chepkoilel", "Maili Nne", "Huruma (Eldoret)", "West Indies", "Sosiani", "Eldoret CBD",
      "Turbo", "Burnt Forest"
    ],
    routeConditions: "Approximately 230 km (~4-4.5 hours) on a same-day schedule, so starting early matters for daylight unloading and room arrangement. Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha.",
    priceDrivers: "Standard apartment starting prices are KES 41,750 (1 Bedroom), KES 43,850 (2 Bedroom), and KES 45,950 (3 Bedroom), depending on item volume, truck size, access, and exact drop-off estate.",
    proof: {
      movesCompleted: 3,
      jobNote: "3 completed moves on the Naivasha-Eldoret route with 4-8 crew members and enclosed transport."
    },
    whatWeHandle: [
      "Two-way moves between Naivasha and Eldoret for 1-3BR standard apartments and houses",
      "Protective wrapping and boxed enclosed transport (Dyna, 403, Canter, or FH)",
      "Spreading beds, fitting curtains, and arranging rooms on arrival"
    ],
    faqs: [
      {
        q: "What are the starting rates for a standard Naivasha-Eldoret move?",
        a: "Starting prices for standard apartments are KES 41,750 (1 Bedroom), KES 43,850 (2 Bedroom), and KES 45,950 (3 Bedroom)."
      },
      {
        q: "How long does the Naivasha-Eldoret move take?",
        a: "It is roughly 230 km and about 4-4.5 hours, operated as a same-day move in both directions."
      },
      {
        q: "Are TV mounting, internet, DSTV, solar, or flood lights included?",
        a: "Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha."
      }
    ],
    related: [
      { href: "/naivasha-to-nakuru-movers", label: "Naivasha <-> Nakuru Movers" },
      { href: "/naivasha-to-kisumu-movers", label: "Naivasha <-> Kisumu Movers" },
      { href: "/naivasha-to-gilgil-movers", label: "Naivasha <-> Gilgil Movers" },
      { href: "/services/house-and-office-moving", label: "House & Office Moving Service" }
    ]
  },
  {
    slug: "naivasha-to-kisumu-movers",
    town: "Kisumu",
    label: "Naivasha <-> Kisumu",
    metaTitle: "Naivasha to Kisumu Movers (Two-Way) | Lake Region Moving",
    metaDescription: "Naivasha to Kisumu and Kisumu to Naivasha movers (3 moves completed). ~260 km / ~4.5-5.5 hrs same-day enclosed trucks, standard 1-3BR apartment rates from KES 43,550.",
    lastUpdated: "2026-12-09",
    shortAnswer: "Swift Relocation Movers runs same-day two-way moves between Naivasha and Kisumu (~260 km, ~4.5-5.5 hrs) with 4-8 crew and boxed enclosed Dyna, 403, Canter, or FH trucks. Standard apartments start from KES 43,550 (1BR), KES 45,850 (2BR), and KES 47,950 (3BR). M-Pesa accepted, Mon-Sat, 24 hours.",
    facts: {
      movesCompleted: 3,
      distance: "~260 km",
      driveTime: "~4.5-5.5 hours",
      usualCustomer: "1 Bedroom and 2, 3 Bedroom houses (standard apartments)",
      vehicleAndCrew: "4-8 crew members; boxed & enclosed Dyna, 403, Canter, or FH",
      scheduleType: "Same Day",
      returnLeg: "Works the same both ways (Naivasha <-> Kisumu)",
      startingPrices: "Standard 1BR from KES 43,550 | 2BR from KES 45,850 | 3BR from KES 47,950"
    },
    summary: "Same-day two-way moves between Naivasha and Kisumu with protective wrapping and room arrangement.",
    highlights: [
      "3 Moves Completed on Route",
      "~260 km / ~4.5-5.5 Hrs Same-Day Move",
      "1BR From KES 43,550 | 2BR From KES 45,850",
      "M-Pesa | Mon-Sat, 24 Hours"
    ],
    scenarios: [
      {
        title: "1BR to 3BR Moves to & From Kisumu",
        detail: "Handles 1-bedroom and 2-3 bedroom standard apartment and house relocations between Naivasha and Kisumu."
      },
      {
        title: "Enclosed Long-Distance Transit",
        detail: "Boxed enclosed trucks protect furniture and household items over the ~260 km route before room setup."
      }
    ],
    destinationAreas: [
      "Milimani", "Kondele", "Mamboleo", "Nyalenda", "Riat Hills", "Lolwe", "Migosi",
      "Polyview", "Tom Mboya Estate", "Arina", "Kibos", "Nyahera", "Obunga",
      "Nyamasaria", "Ahero", "Maseno"
    ],
    routeConditions: "Approximately 260 km (~4.5-5.5 hours) on a same-day schedule, with early dispatch recommended so offloading and room setup finish comfortably. Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha.",
    priceDrivers: "Standard apartment starting prices are KES 43,550 (1 Bedroom), KES 45,850 (2 Bedroom), and KES 47,950 (3 Bedroom), depending on volume, truck size, access, and destination neighborhood.",
    proof: {
      movesCompleted: 3,
      jobNote: "3 completed moves on the Naivasha-Kisumu corridor with 4-8 crew members and enclosed transport."
    },
    whatWeHandle: [
      "Two-way moves between Naivasha and Kisumu for 1-3BR standard apartments and houses",
      "Protective wrapping and boxed enclosed transport (Dyna, 403, Canter, or FH)",
      "Spreading beds, fitting curtains, and arranging kitchen, sitting area, and bedrooms"
    ],
    faqs: [
      {
        q: "What are the starting prices for a standard Naivasha-Kisumu move?",
        a: "Starting prices for standard apartments are KES 43,550 (1 Bedroom), KES 45,850 (2 Bedroom), and KES 47,950 (3 Bedroom)."
      },
      {
        q: "How long does the Naivasha-Kisumu move take?",
        a: "It is roughly 260 km and about 4.5-5.5 hours, run as a same-day two-way move."
      },
      {
        q: "Are TV mounting, internet, DSTV, solar, or flood lights included?",
        a: "Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha."
      }
    ],
    related: [
      { href: "/naivasha-to-eldoret-movers", label: "Naivasha <-> Eldoret Movers" },
      { href: "/naivasha-to-nakuru-movers", label: "Naivasha <-> Nakuru Movers" },
      { href: "/naivasha-to-nairobi-movers", label: "Naivasha <-> Nairobi Movers" },
      { href: "/services/house-and-office-moving", label: "House & Office Moving Service" }
    ]
  },
  {
    slug: "naivasha-to-mombasa-movers",
    town: "Mombasa",
    label: "Naivasha <-> Mombasa",
    metaTitle: "Naivasha to Mombasa Movers (Two-Way) | Coastal Moving",
    metaDescription: "Naivasha to Mombasa and Mombasa to Naivasha movers (1 move completed). ~575-590 km / ~9-11 hrs overnight move with 4-8 crew and boxed enclosed trucks.",
    lastUpdated: "2026-12-09",
    shortAnswer: "Swift Relocation Movers handles overnight two-way moves between Naivasha and Mombasa (~575-590 km, ~9-11 hrs) with 4-8 crew and boxed enclosed Dyna, 403, Canter, or FH trucks. Coastal moves vary because they involve overnight travel and are quoted upon request via M-Pesa, Mon-Sat, 24 hours.",
    facts: {
      movesCompleted: 1,
      distance: "~575-590 km",
      driveTime: "~9-11 hours",
      usualCustomer: "1 Bedroom and 2, 3 Bedroom houses (standard apartments)",
      vehicleAndCrew: "4-8 crew members; boxed & enclosed Dyna, 403, Canter, or FH",
      scheduleType: "Overnight Move",
      returnLeg: "Works the same both ways (Naivasha <-> Mombasa)",
      startingPrices: "Quoted upon request (varies with overnight plan, volume & truck size)"
    },
    summary: "Overnight two-way moves between Naivasha and the Coast with protective wrapping and room arrangement.",
    highlights: [
      "1 Move Completed on Route",
      "~575-590 km / ~9-11 Hrs Overnight Move",
      "Boxed & Enclosed Trucks + 4-8 Crew",
      "M-Pesa | Mon-Sat, 24 Hours"
    ],
    scenarios: [
      {
        title: "Long-Distance Coastal Household Moves",
        detail: "Designed for 1-bedroom and 2-3 bedroom standard apartment and house relocations between Naivasha and Mombasa/coastal towns."
      },
      {
        title: "Overnight Transit & Room Setup",
        detail: "Planned as an overnight move over ~575-590 km (~9-11 hours) with protective wrapping and room arrangement on arrival."
      }
    ],
    destinationAreas: [
      "Nyali", "Bamburi", "Shanzu", "Mtwapa", "Tudor", "Kizingo", "Ganjoni", "Tononoka",
      "Makupa", "Changamwe", "Mikindani", "Miritini", "Port Reitz", "Likoni",
      "Diani (Ukunda)", "Kwale", "Kilifi"
    ],
    routeConditions: "Approximately 575-590 km (~9-11 hours) operated as an overnight move, with boxed enclosed transport protecting items over long distance and coastal weather. Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha.",
    priceDrivers: "All moves towards the Coast vary since they involve overnight travel; pricing is confirmed upon request based on load size, truck type, overnight schedule, and destination.",
    proof: {
      movesCompleted: 1,
      jobNote: "1 completed coastal move on the Naivasha-Mombasa route with 4-8 crew members and boxed enclosed transport."
    },
    whatWeHandle: [
      "Overnight two-way moves between Naivasha and Mombasa for 1-3BR homes and apartments",
      "Protective wrapping and boxed enclosed transport (Dyna, 403, Canter, or FH)",
      "Spreading beds, fitting curtains, and arranging rooms on arrival"
    ],
    faqs: [
      {
        q: "How is pricing handled for Naivasha to Mombasa moves?",
        a: "All moves towards the Coast vary since they involve overnight travel, so inquiries and quotes are handled upon request."
      },
      {
        q: "How far and how long is the Naivasha-Mombasa move?",
        a: "It is roughly 575-590 km (~9-11 hours) and is scheduled as an overnight move in both directions."
      },
      {
        q: "Are TV mounting, internet, DSTV, solar, or flood lights included?",
        a: "Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha."
      }
    ],
    related: [
      { href: "/naivasha-to-nairobi-movers", label: "Naivasha <-> Nairobi Movers" },
      { href: "/naivasha-to-machakos-movers", label: "Naivasha <-> Machakos Movers" },
      { href: "/naivasha-to-nakuru-movers", label: "Naivasha <-> Nakuru Movers" },
      { href: "/services/house-and-office-moving", label: "House & Office Moving Service" }
    ]
  },
  {
    slug: "naivasha-to-ndunyu-njeru-ol-kalou-nyahururu-movers",
    town: "Ndunyu Njeru, Ol Kalou & Nyahururu",
    label: "Naivasha <-> Ndunyu Njeru, Ol Kalou & Nyahururu",
    metaTitle: "Naivasha to Ndunyu Njeru, Ol Kalou & Nyahururu Movers",
    metaDescription: "Same-day two-way movers between Naivasha and Ndunyu Njeru, Ol Kalou & Nyahururu (1 move completed). ~125-140 km / ~1.5-3 hrs, standard 1-3BR rates from KES 23,750.",
    lastUpdated: "2026-12-09",
    shortAnswer: "Swift Relocation Movers runs same-day two-way moves between Naivasha and Ndunyu Njeru, Ol Kalou, and Nyahururu (~125-140 km, ~1.5-3 hrs) with 4-8 crew and boxed enclosed Dyna, 403, Canter, or FH trucks. Standard apartments start from KES 23,750 (1BR), KES 25,550 (2BR), and KES 28,550 (3BR). M-Pesa accepted, Mon-Sat, 24 hours.",
    facts: {
      movesCompleted: 1,
      distance: "~125-140 km",
      driveTime: "~1.5-3 hours",
      usualCustomer: "1 Bedroom and 2, 3 Bedroom houses (standard apartments)",
      vehicleAndCrew: "4-8 crew members; boxed & enclosed Dyna, 403, Canter, or FH",
      scheduleType: "Same Day",
      returnLeg: "Works the same both ways",
      startingPrices: "Standard 1BR from KES 23,750 | 2BR from KES 25,550 | 3BR from KES 28,550"
    },
    summary: "Same-day two-way moves linking Naivasha with Ndunyu Njeru, Ol Kalou, and Nyahururu with protective wrapping and room arrangement.",
    highlights: [
      "1 Move Completed on Route",
      "~125-140 km / ~1.5-3 Hrs Same-Day Move",
      "1BR From KES 23,750 | 2BR From KES 25,550",
      "M-Pesa | Mon-Sat, 24 Hours"
    ],
    scenarios: [
      {
        title: "Kinangop, Ol Kalou & Nyahururu Moves",
        detail: "Covers 1-bedroom and 2-3 bedroom standard apartment and house shifts across Ndunyu Njeru, Ol Kalou, and Nyahururu areas."
      },
      {
        title: "Same-Day Two-Way Coordination",
        detail: "Operates the same way in both directions with boxed enclosed trucks and room setup on arrival."
      }
    ],
    destinationAreas: [
      "Ndunyu Njeru Town", "Engineer", "Njabini", "Kinangop", "North Kinangop", "South Kinangop",
      "Magumu", "Sasumua", "Munyaka", "Murungaru", "Bamboo", "Haraka",
      "Ol Kalou Town", "Rurii", "Passenga", "Gichungo", "Captain", "Kaimbaga", "Tumaini",
      "Mirangine", "Dundori", "Boiman", "Silibwet",
      "Nyahururu Town", "Core Area", "Manguo", "Maina Village", "Asian Quarter", "Igwamiti",
      "Koinange", "Losogwa", "Mutanga", "Marmanet", "Rumuruti", "Ndaragwa", "Shamata",
      "Maili Nne (Nyahururu)"
    ],
    routeConditions: "Approximately 125-140 km (~1.5-3 hours) on a same-day schedule, with enclosed trucks protecting goods across highland stretches and rural/town access roads. Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha.",
    priceDrivers: "Standard apartment starting prices are KES 23,750 (1 Bedroom), KES 25,550 (2 Bedroom), and KES 28,550 (3 Bedroom), depending on load size, truck type, and road/compound access.",
    proof: {
      movesCompleted: 1,
      jobNote: "1 completed move recorded on the Ndunyu Njeru - Ol Kalou corridor with 4-8 crew members and enclosed transport."
    },
    whatWeHandle: [
      "Same-day two-way moves across Ndunyu Njeru, Ol Kalou, and Nyahururu for 1-3BR homes",
      "Protective wrapping and boxed enclosed transport (Dyna, 403, Canter, or FH)",
      "Spreading beds, fitting curtains, and arranging kitchen, sitting area, and bedrooms"
    ],
    faqs: [
      {
        q: "What are the starting rates for standard apartments on this route?",
        a: "Starting prices for standard apartments are KES 23,750 (1 Bedroom), KES 25,550 (2 Bedroom), and KES 28,550 (3 Bedroom)."
      },
      {
        q: "How long does the trip take and is it same-day?",
        a: "It is roughly 125-140 km (~1.5-3 hours) and operates as a same-day two-way move."
      },
      {
        q: "Are TV mounting, internet, DSTV, solar, or flood lights included?",
        a: "Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha."
      }
    ],
    related: [
      { href: "/naivasha-to-nyeri-movers", label: "Naivasha <-> Nyeri Movers" },
      { href: "/naivasha-to-nakuru-movers", label: "Naivasha <-> Nakuru Movers" },
      { href: "/naivasha-to-gilgil-movers", label: "Naivasha <-> Gilgil Movers" },
      { href: "/services/house-and-office-moving", label: "House & Office Moving Service" }
    ]
  },
  {
    slug: "naivasha-to-machakos-movers",
    town: "Machakos",
    label: "Naivasha <-> Machakos",
    metaTitle: "Naivasha to Machakos Movers (Two-Way) | Home Moving",
    metaDescription: "Naivasha to Machakos and Machakos to Naivasha movers (1 move completed). ~175-190 km / ~2-3.5 hrs same-day enclosed trucks, standard 1-3BR apartment rates from KES 39,350.",
    lastUpdated: "2026-12-09",
    shortAnswer: "Swift Relocation Movers runs same-day two-way moves between Naivasha and Machakos (~175-190 km, ~2-3.5 hrs) with 4-8 crew and boxed enclosed Dyna, 403, Canter, or FH trucks. Standard apartments start from KES 39,350 (1BR), KES 41,650 (2BR), and KES 43,750 (3BR). M-Pesa accepted, Mon-Sat, 24 hours.",
    facts: {
      movesCompleted: 1,
      distance: "~175-190 km",
      driveTime: "~2-3.5 hours",
      usualCustomer: "1 Bedroom and 2, 3 Bedroom houses (standard apartments)",
      vehicleAndCrew: "4-8 crew members; boxed & enclosed Dyna, 403, Canter, or FH",
      scheduleType: "Same Day",
      returnLeg: "Works the same both ways",
      startingPrices: "Standard 1BR from KES 39,350 | 2BR from KES 41,650 | 3BR from KES 43,750"
    },
    summary: "Same-day two-way moves between Naivasha and Machakos areas with protective wrapping and room setup.",
    highlights: [
      "1 Move Completed on Route",
      "~175-190 km / ~2-3.5 Hrs Same-Day Move",
      "1BR From KES 39,350 | 2BR From KES 41,650",
      "M-Pesa | Mon-Sat, 24 Hours"
    ],
    scenarios: [
      {
        title: "1BR to 3BR Moves Between Naivasha & Machakos",
        detail: "Covers 1-bedroom and 2-3 bedroom standard apartment and house moves across Machakos towns and surrounding corridors."
      },
      {
        title: "Two-Way Same-Day Dispatch",
        detail: "Operates the same way in both directions with boxed enclosed trucks and full room arrangement."
      }
    ],
    destinationAreas: [
      "Machakos Town", "Miwani", "Eastleigh (Machakos)", "Katoloni", "Kariobangi (Machakos)",
      "Mumbuni", "Mutituni", "Kimutwa", "Kyumvi", "Makutano", "Mua Hills",
      "Athi River", "Kitengela", "Joska", "Malaa", "Kangundo", "Tala"
    ],
    routeConditions: "Roughly 175-190 km (~2-3.5 hours) on a same-day schedule, with boxed enclosed transport protecting items across highway and town stretches. Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha.",
    priceDrivers: "Standard apartment starting prices are KES 39,350 (1 Bedroom), KES 41,650 (2 Bedroom), and KES 43,750 (3 Bedroom), depending on household volume, truck type, and access conditions.",
    proof: {
      movesCompleted: 1,
      jobNote: "1 completed move recorded on the Naivasha-Machakos route with 4-8 crew members and enclosed transport."
    },
    whatWeHandle: [
      "Same-day two-way moves between Naivasha and Machakos for 1-3BR homes and apartments",
      "Protective wrapping and boxed enclosed transport (Dyna, 403, Canter, or FH)",
      "Spreading beds, fitting curtains, and arranging kitchen, sitting area, and bedrooms"
    ],
    faqs: [
      {
        q: "What are the starting prices for a standard Naivasha-Machakos move?",
        a: "Starting prices for standard apartments are KES 39,350 (1 Bedroom), KES 41,650 (2 Bedroom), and KES 43,750 (3 Bedroom)."
      },
      {
        q: "How long does the Naivasha-Machakos trip take?",
        a: "It is roughly 175-190 km (~2-3.5 hours) and operates as a same-day two-way move."
      },
      {
        q: "Are TV mounting, internet, DSTV, solar, or flood lights included?",
        a: "Typical packing, boxing, wrapping, and loading run around ~1.5 hrs (1BR), ~2.5 hrs (2BR), and ~3 hrs (3BR) at ~60 km/h average truck pace, shifting with floor level, stairs, truck access, and traffic while finishing with clothes in closets, shoes on racks, and kitchenware in cabinets. TV mounting, internet, DSTV, solar panel, and flood lights installation are not included in our moving package, though we can help organize them within Naivasha."
      }
    ],
    related: [
      { href: "/naivasha-to-nairobi-movers", label: "Naivasha <-> Nairobi Movers" },
      { href: "/naivasha-to-mombasa-movers", label: "Naivasha <-> Mombasa Movers" },
      { href: "/naivasha-to-thika-movers", label: "Naivasha <-> Thika Movers" },
      { href: "/services/house-and-office-moving", label: "House & Office Moving Service" }
    ]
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
      "Moving in or out of Green Park? Swift Relocation Movers handles the whole job: packing, disassembly, loading, transport, offloading, reassembly and arranging your rooms. We have completed 7 moves in Green Park and plan each one around the estate's gate pass process.",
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
        a: "The price depends on house size, floors and stairs, distance, packing needs and the vehicle required. Send your details and we will quote before move day."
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
        a: "It depends on size, floors, distance, packing and vehicle. Share your details and we will confirm a quote."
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
      "Looking for movers in Panda, Naivasha? We have completed 13 moves in Panda, covering bungalows, guest houses and mansionettes. Our crew wraps, disassembles, loads, transports, offloads and sets up each room, whether you're moving within Panda or across Kenya.",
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
    image: "/Images/Swift Movers Team Unloading a Truck.webp",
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
    image: "/Images/Swift Movers Team.webp",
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
    image: "/Images/Swift Movers Team Loading Lorry.webp",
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
    image: "/Images/Swift Movers Packaging.webp",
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
    image: "/Images/Swift Movers Packaging.webp",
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
    image: "/Images/Swift Movers Truck.webp",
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