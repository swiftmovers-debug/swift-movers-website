export const SITE_CONFIG = {
  businessName: "Swift Relocation Movers",
  shortName: "Swift Movers",
  domain: "https://swiftmovers.co.ke",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "0113 769 913",
  phoneInternational: "+254113769913",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@swiftmovers.co.ke",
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
  hoursLabel: "Monday to Saturday, 24 hours",
  paymentMethods: ["M-Pesa"],
  naivashaPickupAreas: [
    "Lake View", "Upper Kayole", "Lower Kayole", "Mirera", "Karagita",
    "Kihoto", "Kinamba", "Longonot", "High Peak", "Site", "Kabati"
  ],
  pricesReviewedDate: "10 December 2026",
  googleBusinessProfile: {
    status: "created_pending_verification",
    rating: 5.0,
    reviewCount: 6,
    primaryCategory: "Transportation service",
    additionalCategories: [
      "Removals company",
      "Logistics service",
      "Packaging company",
      "Removals Service"
    ]
  },
  fleetSummary: "Right-sized enclosed moving trucks matched to your load"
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
    label: "Naivasha to Nairobi",
    metaTitle: "Naivasha to Nairobi Movers (Two-Way) | House & Office Moving",
    metaDescription: "Naivasha to Nairobi and Nairobi to Naivasha movers (47 moves completed). Same-day ~95-100 km / ~2-2.5 hr highway haul with room setup, starting from KES 24,550 via M-Pesa.",
    shortAnswer: "Covering ~95-100 km in ~2-2.5 hours, we run same-day two-way moves between Naivasha and Nairobi starting from KES 24,550. Early dispatch helps beat highway traffic and estate gate or lift rules, with beds spread, curtains hung, and rooms arranged on arrival.",
    facts: {
      movesCompleted: 47,
      distance: "~95-100 km",
      driveTime: "~2-2.5 hours",
      usualCustomer: "Homes, apartments, and offices moving two-way",
      vehicleAndCrew: "4-8 crew members & right-sized enclosed truck",
      scheduleType: "Same Day",
      returnLeg: "Works the same both ways (Naivasha to Nairobi)",
      startingPrices: "Starting from KES 24,550 (varies by load size, truck match & access)"
    },
    summary: "Same-day two-way moves between Naivasha and Nairobi built around highway timing, apartment lift or gate slots, and full kitchen, living, and bedroom setup.",
    highlights: [
      "47 Moves Completed on Route",
      "Same-Day ~95-100 km (~2-2.5 hrs)",
      "Starting From KES 24,550",
      "M-Pesa | Mon-Sat, 24 Hours"
],
    scenarios: [
      {
            "title": "Rift Valley to Nairobi Estate & Apartment Moves",
            "detail": "Suited to families and households shifting in either direction between Naivasha and Nairobi neighborhoods, wrapping fragile items before loading and setting up bedrooms, sitting areas, and kitchens before wrap-up."
      },
      {
            "title": "Apartment Lifts, Loading Bays & Estate Security",
            "detail": "Planned around Nairobi high-rise lift bookings, service bays, and gated compound check-ins so crew time is spent moving and arranging rather than waiting at entry gates."
      }
],
    destinationAreas: [
      "Fedha", "Westlands", "Embakasi", "Ngara", "Wangige", "Uthiru", "Kilimani", "Kileleshwa",
      "Lavington", "Karen", "Lang'ata", "South B", "South C", "Nairobi West", "Syokimau",
      "Mlolongo", "Donholm", "Buruburu", "Umoja", "Kahawa West", "Roysambu", "Zimmerman",
      "Kasarani", "Mirema", "Parklands", "Ngong Road", "Dagoretti", "Kinoo", "Mountain View",
      "Runda", "Muthaiga", "Rosslyn", "Gigiri"
    ],
    routeConditions: "At ~95-100 km (~2-2.5 hours), starting early avoids peak highway congestion and tight city estate entry windows so our crew can offload and arrange rooms cleanly.",
    priceDrivers: "Starting from KES 24,550, final quotes reflect total load volume, truck match, apartment stairs or lift access, and pickup or drop-off distance from main roads.",
    proof: {
      movesCompleted: 47,
      jobNote: "47 completed Naivasha-Nairobi moves handled two-way with protective wrapping, room setup, and M-Pesa settlement."
    },
    whatWeHandle: [
      "Two-way moves between Naivasha and Nairobi for homes, apartments, and offices",
      "Protective wrapping before transit in boxed & enclosed Dyna, 403, Canter, or FH trucks",
      "Room setup on arrival: spreading beds, fitting curtains, and arranging kitchen, sitting area, and bedrooms"
    ],
    faqs: [
      {
            "q": "How much does a Naivasha to Nairobi or Nairobi to Naivasha move start at?",
            "a": "Moves start from KES 24,550, adjusted for load volume, enclosed truck sizing, stairs or lift rules, and exact estate or apartment access."
      },
      {
            "q": "Can we finish a Naivasha-Nairobi move in a single day?",
            "a": "Yes. Most moves along this ~95-100 km (~2-2.5 hour) corridor run same-day in both directions when scheduled early."
      }
],
    related: [
      { href: "/naivasha-to-kiambu-movers", label: "Naivasha to Kiambu Movers" },
      { href: "/naivasha-to-ruiru-movers", label: "Naivasha to Ruiru Movers" },
      { href: "/naivasha-to-gilgil-movers", label: "Naivasha to Gilgil Movers" },
      { href: "/services/furniture-transport", label: "Furniture & shop furniture transport" }
    ]
  },
  {
    slug: "naivasha-to-nakuru-movers",
    town: "Nakuru",
    label: "Naivasha to Nakuru",
    metaTitle: "Naivasha to Nakuru Movers (Two-Way) | Rift Valley Moving",
    metaDescription: "Naivasha to Nakuru and Nakuru to Naivasha movers (32 moves completed). Short ~70-75 km / ~1.5 hr Rift Valley same-day moves starting from KES 22,550 via M-Pesa.",
    shortAnswer: "Spanning ~70-75 km in roughly 1.5 hours along the Rift Valley, our Naivasha-Nakuru same-day moves start from KES 22,550. Short transit makes it practical to pack, haul, offload, and arrange your new rooms in one day.",
    facts: {
      movesCompleted: 32,
      distance: "~70-75 km",
      driveTime: "~1.5 hours",
      usualCustomer: "Homes and apartments moving two-way",
      vehicleAndCrew: "4-8 crew members & right-sized enclosed truck",
      scheduleType: "Same Day",
      returnLeg: "Works the same both ways (Naivasha to Nakuru)",
      startingPrices: "Starting from KES 22,550 (varies by load size, truck match & access)"
    },
    summary: "Fast ~70-75 km (~1.5 hour) two-way moves between Naivasha and Nakuru with protective wrapping and room arrangement for homes, flats, and offices.",
    highlights: [
      "32 Moves Completed on Route",
      "Same-Day ~70-75 km (~1.5 hrs)",
      "Starting From KES 22,550",
      "M-Pesa | Mon-Sat, 24 Hours"
],
    scenarios: [
      {
            "title": "Quick Rift Valley Transfers Between Naivasha & Nakuru",
            "detail": "Ideal when shifting between Naivasha estates and Nakuru residential areas on a tight timeline without overnight hotel or split-day delays."
      },
      {
            "title": "Interior Plots, Narrow Lanes & Multi-Floor Units",
            "detail": "Accounts for Nakuru plot lanes, perimeter walls, and stairways when staging the truck and carrying wrapped furniture and appliances inside."
      }
],
    destinationAreas: [
      "Milimani", "Section 58", "Naka", "Whitehouse", "Lanet", "Free Area", "Pipeline",
      "Barnabas", "London", "Kiamunyi", "Kabarak", "Olive Inn", "Shaabab", "Racecourse",
      "Ngata", "Salgaa", "Njoro", "Molo", "Subukia"
    ],
    routeConditions: "At ~70-75 km (~1.5 hours), transit time is short, so property access—interior plot turnarounds, compound gates, and upper-floor stairs—often shapes total crew hours more than road distance.",
    priceDrivers: "Starting from KES 22,550, rates depend on household item volume, vehicle size, stair carries or tight lanes, and distance off the main highway.",
    proof: {
      movesCompleted: 32,
      jobNote: "32 completed Naivasha-Nakuru moves with same-day turnaround, room arrangement, and M-Pesa payment."
    },
    whatWeHandle: [
      "Two-way moves between Naivasha and Nakuru for homes and apartments",
      "Protective wrapping and boxed enclosed transport",
      "Spreading beds, fitting curtains, and arranging kitchen, sitting area, and bedrooms"
    ],
    faqs: [
      {
            "q": "What is the starting rate for moving between Naivasha and Nakuru?",
            "a": "Quotes start from KES 22,550, shaped by load size, truck match, stairs or narrow plot lanes, and exact pickup and drop-off access."
      },
      {
            "q": "How long does the drive take between Naivasha and Nakuru?",
            "a": "The corridor covers roughly 70-75 km and takes about 1.5 hours on the road, allowing same-day moves both ways."
      },
      {
            "q": "Will your crew arrange furniture and spread beds in Nakuru?",
            "a": "Yes—we place items in the kitchen, sitting area, and bedrooms, spread beds, and fit curtains as part of move-in setup."
      }
],
    related: [
      { href: "/naivasha-to-gilgil-movers", label: "Naivasha to Gilgil Movers" },
      { href: "/naivasha-to-eldoret-movers", label: "Naivasha to Eldoret Movers" },
      { href: "/naivasha-to-kisumu-movers", label: "Naivasha to Kisumu Movers" },
      { href: "/services/furniture-transport", label: "Furniture & shop furniture transport" }
    ]
  },
  {
    slug: "naivasha-to-gilgil-movers",
    town: "Gilgil",
    label: "Naivasha to Gilgil",
    metaTitle: "Naivasha to Gilgil Movers (Two-Way) | Fast Local Corridor",
    metaDescription: "Naivasha to Gilgil and Gilgil to Naivasha movers (17 moves completed). Short ~30 km / ~35-45 min same-day moves starting from KES 20,350 via M-Pesa.",
    shortAnswer: "Just ~30 km (about 35-45 minutes) from Naivasha, our Gilgil two-way moves start from KES 20,350. Because road time is brief, we focus on careful wrapping, interior plot access, and setting up rooms smoothly.",
    facts: {
      movesCompleted: 17,
      distance: "~30 km",
      driveTime: "~35-45 minutes",
      usualCustomer: "Homes and apartments moving two-way",
      vehicleAndCrew: "4-8 crew members & right-sized enclosed truck",
      scheduleType: "Same Day",
      returnLeg: "Works the same both ways (Naivasha to Gilgil)",
      startingPrices: "Starting from KES 20,350 (varies by load size, truck match & access)"
    },
    summary: "Short-hop ~30 km (~35-45 minute) same-day relocations between Naivasha and Gilgil with protective wrapping and room arrangement.",
    highlights: [
      "17 Moves Completed on Route",
      "Same-Day ~30 km (~35-45 mins)",
      "Starting From KES 20,350",
      "M-Pesa | Mon-Sat, 24 Hours"
],
    scenarios: [
      {
            "title": "Local Neighboring-Town Shifts (Naivasha to Gilgil)",
            "detail": "Built for households and staff moving the short distance between Naivasha and Gilgil who want organized packing, transport, and room setup in hours."
      },
      {
            "title": "Compound & Interior Plot Access",
            "detail": "Handles gravel or interior compound approaches in Gilgil and Naivasha where truck clearance and carry distance matter most."
      }
],
    gilgilPickupAreas: [
      "Gilgil Town", "Elementaita", "Kikopey", "Kasambara", "Kambi Somali",
      "Teacher's Estate", "Karunga", "Eburru", "Marula", "Malewa"
    ],
    destinationAreas: [
      "Gilgil Town", "Elementaita", "Kikopey", "Kasambara", "Kambi Somali",
      "Teacher's Estate", "Karunga", "Eburru", "Marula", "Malewa"
    ],
    routeConditions: "With only ~30 km (~35-45 minutes) between towns, loading efficiency, furniture wrapping, and room arrangement at the destination make up the bulk of the shift.",
    priceDrivers: "Starting from KES 20,350, pricing varies with household load volume, enclosed truck choice, stair steps, and interior compound access.",
    proof: {
      movesCompleted: 17,
      jobNote: "17 completed Naivasha-Gilgil moves with same-day local scheduling and M-Pesa settlement."
    },
    whatWeHandle: [
      "Same-day two-way moves between Naivasha and Gilgil for homes and apartments",
      "Protective wrapping and boxed enclosed transport",
      "Spreading beds, fitting curtains, and arranging rooms on arrival"
    ],
    faqs: [
      {
            "q": "How much do Naivasha to Gilgil moves start from?",
            "a": "Moves start from KES 20,350, adjusted for item volume, vehicle match, stairs, and compound or interior plot access."
      },
      {
            "q": "How quick is a move between Naivasha and Gilgil?",
            "a": "Road distance is roughly 30 km (~35-45 minutes), making same-day loading, transport, and room setup straightforward."
      },
      {
            "q": "Do you handle moves in both directions between Naivasha and Gilgil?",
            "a": "Yes—we run two-way moves from Naivasha to Gilgil as well as from Gilgil into Naivasha."
      }
],
    related: [
      { href: "/naivasha-to-nakuru-movers", label: "Naivasha to Nakuru Movers" },
      { href: "/naivasha-to-nairobi-movers", label: "Naivasha to Nairobi Movers" },
      { href: "/naivasha-to-ndunyu-njeru-ol-kalou-nyahururu-movers", label: "Naivasha to Ndunyu Njeru, Ol Kalou & Nyahururu Movers" },
      { href: "/services/furniture-transport", label: "Furniture & shop furniture transport" }
    ]
  },
  {
    slug: "naivasha-to-kiambu-movers",
    town: "Kiambu",
    label: "Naivasha to Kiambu",
    metaTitle: "Naivasha to Kiambu Movers (Two-Way) | Home Moving",
    metaDescription: "Naivasha to Kiambu and Kiambu to Naivasha movers (39 moves completed). ~95-110 km / ~2-2.5 hr same-day moves starting from KES 31,150 via M-Pesa.",
    shortAnswer: "Covering ~95-110 km in ~2-2.5 hours, two-way moves between Naivasha and Kiambu start from KES 31,150. We plan around Kiambu estate lanes, slopes, and security gates with protective wrapping and full room arrangement.",
    facts: {
      movesCompleted: 39,
      distance: "~95-110 km",
      driveTime: "~2-2.5 hours",
      usualCustomer: "Homes, apartments, compounds, and offices moving two-way",
      vehicleAndCrew: "4-8 crew members & right-sized enclosed truck",
      scheduleType: "Same Day",
      returnLeg: "Works the same both ways (Naivasha to Kiambu)",
      startingPrices: "Starting from KES 31,150 (varies by load size, truck match & access)"
    },
    summary: "Same-day two-way moves between Naivasha and Kiambu tailored to gated estates, sloped driveways, and full room setup.",
    highlights: [
      "39 Moves Completed on Route",
      "Same-Day ~95-110 km (~2-2.5 hrs)",
      "Starting From KES 31,150",
      "M-Pesa | Mon-Sat, 24 Hours"
],
    scenarios: [
      {
            "title": "Kiambu Gated Estates & Family Homes",
            "detail": "Suited to family homes, bungalows, and apartments moving between Naivasha and Kiambu with structured packing, wrapping, and room organization."
      },
      {
            "title": "Estate Access, Slopes & Gate Clearance",
            "detail": "Accounts for Kiambu compound gradients, narrow estate roads, and gate registration so trucks park safely and crew work efficiently."
      }
],
    destinationAreas: [
      "Kiambu Town", "Ruaka", "Runda Mumwe", "Ndumberi", "Kirigiti", "Ridgeways", "Fourways",
      "Limuru", "Tigoni", "Banana Hill", "Karuri", "Kikuyu", "Thogoto", "Ondiri", "Regen",
      "Gitaru", "Wangige", "Kabete", "Githunguri"
    ],
    routeConditions: "Spanning ~95-110 km (~2-2.5 hours), estate road gradients and gated-community rules in Kiambu can add extra carry distance if trucks must stage outside a plot.",
    priceDrivers: "Starting from KES 31,150, quotes reflect total volume, truck selection, stairs or compound slopes, and exact Kiambu estate access.",
    proof: {
      movesCompleted: 39,
      jobNote: "39 completed Naivasha-Kiambu moves delivered two-way with room setup and M-Pesa payment."
    },
    whatWeHandle: [
      "Two-way moves between Naivasha and Kiambu for homes and apartments",
      "Boxed & enclosed transport (Dyna, 403, Canter, or FH) with protective wrapping",
      "Spreading beds, fitting curtains, and arranging bedrooms, sitting area, and kitchen"
    ],
    faqs: [
      {
            "q": "What is the starting price for a Naivasha to Kiambu move?",
            "a": "Moves start from KES 31,150, adjusted for load volume, enclosed truck match, stairs or slope access, and exact estate location."
      },
      {
            "q": "Are Naivasha-Kiambu moves completed on the same day?",
            "a": "Yes—the route is roughly 95-110 km (~2-2.5 hours) and runs same-day in both directions."
      },
      {
            "q": "What room setup do you do on arrival in Kiambu or Naivasha?",
            "a": "We place furniture across the kitchen, sitting area, and bedrooms, spread beds, and fit curtains so your space is livable right away."
      }
],
    related: [
      { href: "/naivasha-to-ruiru-movers", label: "Naivasha to Ruiru Movers" },
      { href: "/naivasha-to-nairobi-movers", label: "Naivasha to Nairobi Movers" },
      { href: "/naivasha-to-thika-movers", label: "Naivasha to Thika Movers" },
      { href: "/services/furniture-transport", label: "Furniture & shop furniture transport" }
    ]
  },
  {
    slug: "naivasha-to-ruiru-movers",
    town: "Ruiru",
    label: "Naivasha to Ruiru",
    metaTitle: "Naivasha to Ruiru Movers (Two-Way) | Estate Moving",
    metaDescription: "Naivasha to Ruiru and Ruiru to Naivasha movers (19 moves completed). ~110-115 km / ~2.5 hr same-day moves starting from KES 32,550 via M-Pesa.",
    shortAnswer: "Running ~110-115 km in about 2.5 hours, moves between Naivasha and Ruiru start from KES 32,550. We coordinate around Ruiru estate security gates, apartment blocks, and highway timing with complete room setup.",
    facts: {
      movesCompleted: 19,
      distance: "~110-115 km",
      driveTime: "~2.5 hours",
      usualCustomer: "Homes, apartments, compounds, and offices moving two-way",
      vehicleAndCrew: "4-8 crew members & right-sized enclosed truck",
      scheduleType: "Same Day",
      returnLeg: "Works the same both ways (Naivasha to Ruiru)",
      startingPrices: "Starting from KES 32,550 (varies by load size, truck match & access)"
    },
    summary: "Same-day two-way moves between Naivasha and Ruiru built for fast-growing estates, apartments, and family houses.",
    highlights: [
      "19 Moves Completed on Route",
      "Same-Day ~110-115 km (~2.5 hrs)",
      "Starting From KES 32,550",
      "M-Pesa | Mon-Sat, 24 Hours"
],
    scenarios: [
      {
            "title": "Ruiru Estate & Apartment Relocations",
            "detail": "Designed for households moving between Naivasha and Ruiru estates, handling wrapping, loading, transport, and kitchen, living, and bedroom arrangement."
      },
      {
            "title": "Gate Protocols & Multi-Storey Stairwells",
            "detail": "Prepares for Ruiru court/estate visitor passes, parking rules, and walk-up stairs or lift access."
      }
],
    destinationAreas: [
      "Membley", "Kamakis", "Eastern Bypass", "Ruiru Town", "Tatu City", "Kahawa Sukari",
      "Kahawa Wendani", "Kenyatta University (KU) Area", "Githurai 44 & 45", "Kimbo",
      "Toll Station", "Mugutha", "Juja", "Kalimoni", "Witeithie"
    ],
    routeConditions: "At ~110-115 km (~2.5 hours), early departure helps keep highway and Ruiru estate arrival windows predictable for same-day offloading and setup.",
    priceDrivers: "Starting from KES 32,550, pricing depends on load volume, truck match, floor or stair access, and estate entry conditions.",
    proof: {
      movesCompleted: 19,
      jobNote: "19 completed Naivasha-Ruiru moves with two-way enclosed transport and M-Pesa settlement."
    },
    whatWeHandle: [
      "Two-way moves between Naivasha and Ruiru for homes and apartments",
      "Protective wrapping and boxed enclosed transport",
      "Spreading beds, fitting curtains, and arranging kitchen, sitting area, and bedrooms"
    ],
    faqs: [
      {
            "q": "How much does a Naivasha to Ruiru move start at?",
            "a": "Moves start from KES 32,550, adjusted for load volume, right-sized truck match, floors or stairs, and estate access."
      },
      {
            "q": "Is the Naivasha-Ruiru route same-day both ways?",
            "a": "Yes—covering ~110-115 km in roughly 2.5 hours, moves operate same-day from Naivasha to Ruiru and Ruiru to Naivasha."
      },
      {
            "q": "How do I book and pay for a Ruiru move?",
            "a": "Confirm your move details by phone or WhatsApp ahead of move day; payments are accepted via M-Pesa."
      }
],
    related: [
      { href: "/naivasha-to-thika-movers", label: "Naivasha to Thika Movers" },
      { href: "/naivasha-to-kiambu-movers", label: "Naivasha to Kiambu Movers" },
      { href: "/naivasha-to-nairobi-movers", label: "Naivasha to Nairobi Movers" },
      { href: "/services/furniture-transport", label: "Furniture & shop furniture transport" }
    ]
  },
  {
    slug: "naivasha-to-thika-movers",
    town: "Thika",
    label: "Naivasha to Thika",
    metaTitle: "Naivasha to Thika Movers (Two-Way) | Home Moving",
    metaDescription: "Naivasha to Thika and Thika to Naivasha movers (19 moves completed). ~130 km / ~2.5-3 hr same-day moves starting from KES 35,650 via M-Pesa.",
    shortAnswer: "Covering ~130 km in ~2.5-3 hours, moves between Naivasha and Thika start from KES 35,650. We handle wrapping, highway transit, and full room setup in one day across Thika residential and commercial spots.",
    facts: {
      movesCompleted: 19,
      distance: "~130 km",
      driveTime: "~2.5-3 hours",
      usualCustomer: "Homes, apartments, compounds, and offices moving two-way",
      vehicleAndCrew: "4-8 crew members & right-sized enclosed truck",
      scheduleType: "Same Day",
      returnLeg: "Works the same both ways (Naivasha to Thika)",
      startingPrices: "Starting from KES 35,650 (varies by load size, truck match & access)"
    },
    summary: "Same-day two-way moves between Naivasha and Thika with protective wrapping, room setup, and M-Pesa payment.",
    highlights: [
      "19 Moves Completed on Route",
      "Same-Day ~130 km (~2.5-3 hrs)",
      "Starting From KES 35,650",
      "M-Pesa | Mon-Sat, 24 Hours"
],
    scenarios: [
      {
            "title": "Home & Office Shifts Along the Thika Corridor",
            "detail": "Covers family homes, apartments, and offices moving between Naivasha and Thika with wrapped transit and organized room placement."
      },
      {
            "title": "Estate Turnarounds & Multi-Room Setup",
            "detail": "Plans truck positioning around Thika estate roads and finishes with beds spread, curtains hung, and rooms arranged."
      }
],
    destinationAreas: [
      "Thika Town", "Makongeni", "Section 9", "Section 2", "Ngoingwa", "Landless", "Pilot",
      "Biafra", "Starehe", "Garissa Road", "Kilimambogo", "Munyu", "Gatuanyaga", "Gatundu",
      "Juja Farm", "Kenol", "Kabati"
    ],
    routeConditions: "At ~130 km (~2.5-3 hours), starting early keeps both highway transit and Thika unloading/room setup well within daylight hours.",
    priceDrivers: "Starting from KES 35,650, rates reflect household or office load volume, vehicle sizing, floor or stair access, and drop-off distance.",
    proof: {
      movesCompleted: 19,
      jobNote: "19 completed Naivasha-Thika corridor moves with boxed enclosed transport and M-Pesa payment."
    },
    whatWeHandle: [
      "Two-way moves between Naivasha and Thika for homes and apartments",
      "Protective wrapping and boxed enclosed transport",
      "Spreading beds, fitting curtains, and arranging kitchen, sitting area, and bedrooms"
    ],
    faqs: [
      {
            "q": "What do moves between Naivasha and Thika start at?",
            "a": "Moves start from KES 35,650, depending on item volume, truck choice, floor or stair access, and exact drop-off location."
      },
      {
            "q": "Can a Naivasha to Thika move be completed same-day?",
            "a": "Yes—at ~130 km (~2.5-3 hours), moves run same-day in both directions when scheduled early."
      },
      {
            "q": "Do you arrange rooms after offloading in Thika?",
            "a": "Yes—our crew places furniture across the kitchen, sitting area, and bedrooms, spreads beds, and fits curtains."
      }
],
    related: [
      { href: "/naivasha-to-ruiru-movers", label: "Naivasha to Ruiru Movers" },
      { href: "/naivasha-to-kiambu-movers", label: "Naivasha to Kiambu Movers" },
      { href: "/naivasha-to-nyeri-movers", label: "Naivasha to Nyeri Movers" },
      { href: "/services/furniture-transport", label: "Furniture & shop furniture transport" }
    ]
  },
  {
    slug: "naivasha-to-nyeri-movers",
    town: "Nyeri",
    label: "Naivasha to Nyeri",
    metaTitle: "Naivasha to Nyeri Movers (Two-Way) | Highland Moving",
    metaDescription: "Naivasha to Nyeri and Nyeri to Naivasha movers (9 moves completed). ~145-160 km / ~3-3.5 hr same-day moves starting from KES 36,550 via M-Pesa.",
    shortAnswer: "Spanning ~145-160 km in ~3-3.5 hours, moves between Naivasha and Nyeri start from KES 36,550. We plan around highland road conditions, compound access, and room arrangement so your household settles in smoothly.",
    facts: {
      movesCompleted: 9,
      distance: "~145-160 km",
      driveTime: "~3-3.5 hours",
      usualCustomer: "Homes, apartments, compounds, and offices moving two-way",
      vehicleAndCrew: "4-8 crew members & right-sized enclosed truck",
      scheduleType: "Same Day",
      returnLeg: "Works the same both ways (Naivasha to Nyeri)",
      startingPrices: "Starting from KES 36,550 (varies by load size, truck match & access)"
    },
    summary: "Same-day two-way moves between Naivasha and Nyeri with protective wrapping and room arrangement on arrival.",
    highlights: [
      "9 Moves Completed on Route",
      "Same-Day ~145-160 km (~3-3.5 hrs)",
      "Starting From KES 36,550",
      "M-Pesa | Mon-Sat, 24 Hours"
],
    scenarios: [
      {
            "title": "Central Highlands Relocations (Naivasha to Nyeri)",
            "detail": "Built for households moving between Naivasha and Nyeri towns or estates with secure wrapping and complete room setup."
      },
      {
            "title": "Highland Compounds & Winding Approaches",
            "detail": "Matches vehicle size to compound entry widths, driveways, and stairways in Nyeri and Naivasha."
      }
],
    destinationAreas: [
      "Nyeri Town", "Ruring'u", "King'ong'o", "Skuta", "Ring Road", "Asian Quarter", "Kamakwa",
      "Kangemi (Nyeri)", "Classic", "Pembe Tatu", "Karatina", "Mweiga", "Naro Moru",
      "Othaya", "Mukurweini", "Chaka"
    ],
    routeConditions: "At ~145-160 km (~3-3.5 hours), highland road curves and compound access make early loading essential for smooth offloading and room setup.",
    priceDrivers: "Starting from KES 36,550, quotes vary with load volume, truck match, compound or stair access, and exact town or estate stop.",
    proof: {
      movesCompleted: 9,
      jobNote: "9 completed Naivasha-Nyeri moves handled two-way with room setup and M-Pesa settlement."
    },
    whatWeHandle: [
      "Two-way moves between Naivasha and Nyeri for homes and apartments",
      "Boxed & enclosed transport (Dyna, 403, Canter, or FH) with protective wrapping",
      "Spreading beds, fitting curtains, and arranging kitchen, sitting area, and bedrooms"
    ],
    faqs: [
      {
            "q": "How much does a Naivasha to Nyeri move start from?",
            "a": "Moves start from KES 36,550, influenced by household volume, truck sizing, access conditions, and exact destination."
      },
      {
            "q": "How long does transit take between Naivasha and Nyeri?",
            "a": "The trip covers ~145-160 km and typically takes around 3-3.5 hours depending on road and compound conditions."
      },
      {
            "q": "Do you handle moves from Nyeri back to Naivasha too?",
            "a": "Yes—our coverage works two-way between Naivasha and Nyeri."
      }
],
    related: [
      { href: "/naivasha-to-thika-movers", label: "Naivasha to Thika Movers" },
      { href: "/naivasha-to-kiambu-movers", label: "Naivasha to Kiambu Movers" },
      { href: "/naivasha-to-nakuru-movers", label: "Naivasha to Nakuru Movers" },
      { href: "/services/furniture-transport", label: "Furniture & shop furniture transport" }
    ]
  },
  {
    slug: "naivasha-to-eldoret-movers",
    town: "Eldoret",
    label: "Naivasha to Eldoret",
    metaTitle: "Naivasha to Eldoret Movers (Two-Way) | Long-Haul Moving",
    metaDescription: "Naivasha to Eldoret and Eldoret to Naivasha overnight movers (3 moves completed). ~230 km / ~5 hr transit starting from KES 41,750 via M-Pesa.",
    shortAnswer: "Covering ~230 km (~5 hours on the road), Naivasha-Eldoret moves are scheduled as Overnight Moves starting from KES 41,750. Built around safe long-haul pacing, protective wrapping, and full room arrangement.",
    facts: {
      movesCompleted: 3,
      distance: "~230 km",
      driveTime: "~4-4.5 hours",
      usualCustomer: "Homes, apartments, compounds, and offices moving two-way",
      vehicleAndCrew: "4-8 crew members & right-sized enclosed truck",
      scheduleType: "Overnight Move",
      returnLeg: "Works the same both ways (Naivasha to Eldoret)",
      startingPrices: "Starting from KES 41,750 (varies by load size, truck match & access)"
    },
    summary: "Overnight two-way moves between Naivasha and Eldoret with right-sized enclosed trucks, protective wrapping, and room setup.",
    highlights: [
      "3 Moves Completed on Route",
      "Overnight Move (~230 km / ~5 hrs)",
      "Starting From KES 41,750",
      "M-Pesa | Mon-Sat, 24 Hours"
],
    scenarios: [
      {
            "title": "Overnight Long-Haul Moves to & From Eldoret",
            "detail": "Structured as an overnight move rather than a rushed single-day sprint, giving crew and load proper pacing across ~230 km before room setup."
      },
      {
            "title": "Full Household Wrapping & Estate Offloading",
            "detail": "Protects furniture, appliances, and delicate items for long-distance transit and sets up bedrooms, sitting areas, and kitchens on arrival."
      }
],
    destinationAreas: [
      "Elgon View", "Kapsoya", "Pioneer", "Langas", "Annex", "Action", "Munyaka", "Kimumu",
      "Chepkoilel", "Maili Nne", "Huruma (Eldoret)", "West Indies", "Sosiani", "Eldoret CBD",
      "Turbo", "Burnt Forest"
    ],
    routeConditions: "Because the route spans ~230 km (~5 hours driving) plus full loading and room setup, we run it as an Overnight Move so long-distance transport stays safe and unhurried.",
    priceDrivers: "Starting from KES 41,750, final quotes reflect load volume, truck match, overnight haul logistics, and Eldoret or Naivasha access.",
    proof: {
      movesCompleted: 3,
      jobNote: "3 completed Naivasha-Eldoret overnight moves with enclosed transport, room setup, and M-Pesa payment."
    },
    whatWeHandle: [
      "Overnight two-way moves between Naivasha and Eldoret for homes and apartments",
      "Protective wrapping and boxed enclosed transport",
      "Spreading beds, fitting curtains, and arranging rooms on arrival"
    ],
    faqs: [
      {
            "q": "Why is the Naivasha to Eldoret move scheduled as an Overnight Move?",
            "a": "At ~230 km (~5 hours transit) plus full loading and room setup, an overnight schedule keeps long-haul transport safe and well-paced."
      },
      {
            "q": "What is the starting price for a Naivasha-Eldoret move?",
            "a": "Moves start from KES 41,750, depending on item volume, truck match, property access, and exact drop-off estate."
      },
      {
            "q": "Do you arrange rooms and spread beds after the overnight haul?",
            "a": "Yes—we place items in the kitchen, sitting area, and bedrooms, spread beds, and fit curtains on arrival."
      }
],
    related: [
      { href: "/naivasha-to-nakuru-movers", label: "Naivasha to Nakuru Movers" },
      { href: "/naivasha-to-kisumu-movers", label: "Naivasha to Kisumu Movers" },
      { href: "/naivasha-to-gilgil-movers", label: "Naivasha to Gilgil Movers" },
      { href: "/services/furniture-transport", label: "Furniture & shop furniture transport" }
    ]
  },
  {
    slug: "naivasha-to-kisumu-movers",
    town: "Kisumu",
    label: "Naivasha to Kisumu",
    metaTitle: "Naivasha to Kisumu Movers (Two-Way) | Lake Region Moving",
    metaDescription: "Naivasha to Kisumu and Kisumu to Naivasha overnight movers (3 moves completed). ~260 km overnight move starting from KES 43,550 via M-Pesa.",
    shortAnswer: "Spanning ~260 km, moves between Naivasha and Kisumu run as Overnight Moves starting from KES 43,550. Designed for long-haul safety, protective wrapping, and complete room setup on arrival.",
    facts: {
      movesCompleted: 3,
      distance: "~260 km",
      driveTime: "~4.5-5.5 hours",
      usualCustomer: "Homes, apartments, compounds, and offices moving two-way",
      vehicleAndCrew: "4-8 crew members & right-sized enclosed truck",
      scheduleType: "Overnight Move",
      returnLeg: "Works the same both ways (Naivasha to Kisumu)",
      startingPrices: "Starting from KES 43,550 (varies by load size, truck match & access)"
    },
    summary: "Overnight two-way moves between Naivasha and Kisumu with right-sized enclosed trucks, protective wrapping, and room arrangement.",
    highlights: [
      "3 Moves Completed on Route",
      "Overnight Move (~260 km)",
      "Starting From KES 43,550",
      "M-Pesa | Mon-Sat, 24 Hours"
],
    scenarios: [
      {
            "title": "Lakeside & Rift Valley Overnight Transfers",
            "detail": "Built for households relocating between Naivasha and Kisumu with an overnight schedule that supports careful long-haul driving and thorough room setup."
      },
      {
            "title": "Neighborhood Access & Unloading in Kisumu",
            "detail": "Plans around Kisumu estate lanes, compound gates, and stairs or slopes before offloading and arranging rooms."
      }
],
    destinationAreas: [
      "Milimani", "Kondele", "Mamboleo", "Nyalenda", "Riat Hills", "Lolwe", "Migosi",
      "Polyview", "Tom Mboya Estate", "Arina", "Kibos", "Nyahera", "Obunga",
      "Nyamasaria", "Ahero", "Maseno"
    ],
    routeConditions: "Covering ~260 km between Naivasha and Kisumu, we schedule this corridor as an Overnight Move to allow safe long-distance transit, proper rest, and full room arrangement.",
    priceDrivers: "Starting from KES 43,550, pricing depends on load volume, truck match, overnight haul requirements, and destination neighborhood access.",
    proof: {
      movesCompleted: 3,
      jobNote: "3 completed Naivasha-Kisumu overnight moves with enclosed transport, room setup, and M-Pesa payment."
    },
    whatWeHandle: [
      "Overnight two-way moves between Naivasha and Kisumu for homes and apartments",
      "Protective wrapping and boxed enclosed transport",
      "Spreading beds, fitting curtains, and arranging kitchen, sitting area, and bedrooms"
    ],
    faqs: [
      {
            "q": "How much do moves between Naivasha and Kisumu start at?",
            "a": "Moves start from KES 43,550 as an Overnight Move, adjusted for load volume, truck match, access, and Kisumu neighborhood details."
      },
      {
            "q": "Are Naivasha-Kisumu moves overnight in both directions?",
            "a": "Yes—both Naivasha to Kisumu and Kisumu to Naivasha moves across ~260 km follow an Overnight Move schedule."
      },
      {
            "q": "How is payment handled for a Kisumu move?",
            "a": "Confirm your quote and move date by phone or WhatsApp in advance; payments are settled via M-Pesa."
      }
],
    related: [
      { href: "/naivasha-to-eldoret-movers", label: "Naivasha to Eldoret Movers" },
      { href: "/naivasha-to-nakuru-movers", label: "Naivasha to Nakuru Movers" },
      { href: "/naivasha-to-nairobi-movers", label: "Naivasha to Nairobi Movers" },
      { href: "/services/furniture-transport", label: "Furniture & shop furniture transport" }
    ]
  },
  {
    slug: "naivasha-to-mombasa-movers",
    town: "Mombasa",
    label: "Naivasha to Mombasa",
    metaTitle: "Naivasha to Mombasa Movers (Two-Way) | Coastal Moving",
    metaDescription: "Naivasha to Mombasa and Mombasa to Naivasha overnight movers (1 move completed). ~575-590 km / ~9-11 hr coastal haul quoted upon request via M-Pesa.",
    shortAnswer: "Covering ~575-590 km (~9-11 hours driving), Naivasha-Mombasa moves are Overnight Moves quoted upon request. Because coastal hauls involve overnight travel, vehicle setup, and specific load details, we price each move custom via M-Pesa.",
    facts: {
      movesCompleted: 1,
      distance: "~575-590 km",
      driveTime: "~9-11 hours",
      usualCustomer: "Homes, apartments, compounds, and offices moving two-way",
      vehicleAndCrew: "4-8 crew members & right-sized enclosed truck",
      scheduleType: "Overnight Move",
      returnLeg: "Works the same both ways (Naivasha to Mombasa)",
      startingPrices: "Quoted upon request (varies with overnight plan, volume & truck size)"
    },
    summary: "Overnight long-haul two-way moves between Naivasha and Mombasa (~575-590 km) quoted custom upon request.",
    highlights: [
      "1 Move Completed on Route",
      "Overnight Move (~575-590 km)",
      "Quoted Upon Request",
      "M-Pesa | Mon-Sat, 24 Hours"
],
    scenarios: [
      {
            "title": "Long-Distance Coastal Overnight Moves",
            "detail": "Tailored for full-household relocations between Naivasha and Mombasa (~575-590 km, ~9-11 hours) where overnight routing and load securing are essential."
      },
      {
            "title": "Custom Quote Based on Load & Coastal Schedule",
            "detail": "Because every coastal move varies with volume, truck size, and overnight plan, we confirm a tailored quote before move day."
      }
],
    destinationAreas: [
      "Nyali", "Bamburi", "Shanzu", "Mtwapa", "Tudor", "Kizingo", "Ganjoni", "Tononoka",
      "Makupa", "Changamwe", "Mikindani", "Miritini", "Port Reitz", "Likoni",
      "Diani (Ukunda)", "Kwale", "Kilifi"
    ],
    routeConditions: "At ~575-590 km (~9-11 hours driving), the Naivasha-Mombasa route is an Overnight Move requiring careful load securing, overnight pacing, and planned offloading in Mombasa or Naivasha.",
    priceDrivers: "Quoted upon request—coastal moves vary with overnight travel plan, item volume, enclosed truck sizing, and property access.",
    proof: {
      movesCompleted: 1,
      jobNote: "1 completed Naivasha-Mombasa overnight move with boxed enclosed transport and M-Pesa settlement."
    },
    whatWeHandle: [
      "Overnight two-way moves between Naivasha and Mombasa for homes and apartments",
      "Protective wrapping and boxed enclosed transport",
      "Spreading beds, fitting curtains, and arranging rooms on arrival"
    ],
    faqs: [
      {
            "q": "Why isn't there a fixed starting price listed for Mombasa?",
            "a": "Coastal moves span ~575-590 km (~9-11 hours) as an Overnight Move and vary with overnight plan, volume, and truck size, so we quote upon request."
      },
      {
            "q": "How do I get a quote for Naivasha to Mombasa or Mombasa to Naivasha?",
            "a": "Share your move size, pickup and drop-off locations, and preferred dates via our quote form, call, or WhatsApp for a custom quote."
      },
      {
            "q": "Do you handle return moves from Mombasa back to Naivasha?",
            "a": "Yes—we operate two-way overnight moves between Naivasha and Mombasa."
      }
],
    related: [
      { href: "/naivasha-to-nairobi-movers", label: "Naivasha to Nairobi Movers" },
      { href: "/naivasha-to-machakos-movers", label: "Naivasha to Machakos Movers" },
      { href: "/naivasha-to-nakuru-movers", label: "Naivasha to Nakuru Movers" },
      { href: "/services/furniture-transport", label: "Furniture & shop furniture transport" }
    ]
  },
  {
    slug: "naivasha-to-ndunyu-njeru-ol-kalou-nyahururu-movers",
    town: "Ndunyu Njeru, Ol Kalou & Nyahururu",
    label: "Naivasha to Ndunyu Njeru, Ol Kalou & Nyahururu",
    metaTitle: "Naivasha to Ndunyu Njeru, Ol Kalou & Nyahururu Movers",
    metaDescription: "Naivasha to Ndunyu Njeru, Ol Kalou & Nyahururu movers (1 move completed). ~125-140 km / ~1.5-3 hr same-day moves starting from KES 34,850 via M-Pesa.",
    shortAnswer: "Covering ~125-140 km (~1.5-3 hours), moves between Naivasha and Ndunyu Njeru, Ol Kalou, and Nyahururu start from KES 34,850. Built for rural/town road access, protective wrapping, and room setup.",
    facts: {
      movesCompleted: 1,
      distance: "~125-140 km",
      driveTime: "~1.5-3 hours",
      usualCustomer: "Homes, apartments, compounds, and offices moving two-way",
      vehicleAndCrew: "4-8 crew members & right-sized enclosed truck",
      scheduleType: "Same Day",
      returnLeg: "Works the same both ways",
      startingPrices: "Starting from KES 34,850 (varies by load size, truck match & access)"
    },
    summary: "Same-day two-way moves between Naivasha and Ndunyu Njeru, Ol Kalou, and Nyahururu starting from KES 34,850.",
    highlights: [
      "1 Move Completed on Route",
      "Same-Day ~125-140 km (~1.5-3 hrs)",
      "Starting From KES 34,850",
      "M-Pesa | Mon-Sat, 24 Hours"
],
    scenarios: [
      {
            "title": "Town & Compound Moves Across Ndunyu Njeru, Ol Kalou & Nyahururu",
            "detail": "Suited to households shifting between Naivasha and Ndunyu Njeru, Ol Kalou, or Nyahururu with full wrapping and room arrangement."
      },
      {
            "title": "Murram & Interior Compound Approaches",
            "detail": "Accounts for compound lanes, gates, and rural/town road stretches when matching the truck to your load."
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
    routeConditions: "Spanning ~125-140 km (~1.5-3 hours), road conditions and compound access along Ndunyu Njeru, Ol Kalou, and Nyahururu guide truck sizing and loading pace.",
    priceDrivers: "Starting from KES 34,850, pricing depends on load volume, truck match, and road or compound access at pickup and drop-off.",
    proof: {
      movesCompleted: 1,
      jobNote: "1 completed move on the Ndunyu Njeru - Ol Kalou corridor with enclosed transport and M-Pesa payment."
    },
    whatWeHandle: [
      "Same-day two-way moves across Ndunyu Njeru, Ol Kalou, and Nyahururu for homes",
      "Protective wrapping and boxed enclosed transport",
      "Spreading beds, fitting curtains, and arranging kitchen, sitting area, and bedrooms"
    ],
    faqs: [
      {
            "q": "What do moves to Ndunyu Njeru, Ol Kalou, or Nyahururu start from?",
            "a": "Moves start from KES 34,850, depending on load volume, enclosed truck match, and road or compound access."
      },
      {
            "q": "Are moves along this corridor same-day?",
            "a": "Yes—covering ~125-140 km (~1.5-3 hours), moves run same-day in both directions when scheduled early."
      },
      {
            "q": "Can you handle moves from Nyahururu or Ol Kalou into Naivasha?",
            "a": "Yes—we run two-way moves into Naivasha as well as outbound from Naivasha."
      }
],
    related: [
      { href: "/naivasha-to-nyeri-movers", label: "Naivasha to Nyeri Movers" },
      { href: "/naivasha-to-nakuru-movers", label: "Naivasha to Nakuru Movers" },
      { href: "/naivasha-to-gilgil-movers", label: "Naivasha to Gilgil Movers" },
      { href: "/services/furniture-transport", label: "Furniture & shop furniture transport" }
    ]
  },
  {
    slug: "naivasha-to-machakos-movers",
    town: "Machakos",
    label: "Naivasha to Machakos",
    metaTitle: "Naivasha to Machakos Movers (Two-Way) | Home Moving",
    metaDescription: "Naivasha to Machakos and Machakos to Naivasha movers (1 move completed). ~175-190 km / ~2-3.5 hr same-day moves starting from KES 39,350 via M-Pesa.",
    shortAnswer: "Covering ~175-190 km (~2-3.5 hours), moves between Naivasha and Machakos start from KES 39,350. Planned for long-corridor timing, protective wrapping, and room arrangement on arrival.",
    facts: {
      movesCompleted: 1,
      distance: "~175-190 km",
      driveTime: "~2-3.5 hours",
      usualCustomer: "Homes, apartments, compounds, and offices moving two-way",
      vehicleAndCrew: "4-8 crew members & right-sized enclosed truck",
      scheduleType: "Same Day",
      returnLeg: "Works the same both ways",
      startingPrices: "Starting from KES 39,350 (varies by load size, truck match & access)"
    },
    summary: "Same-day two-way moves between Naivasha and Machakos starting from KES 39,350 with room setup and M-Pesa payment.",
    highlights: [
      "1 Move Completed on Route",
      "Same-Day ~175-190 km (~2-3.5 hrs)",
      "Starting From KES 39,350",
      "M-Pesa | Mon-Sat, 24 Hours"
],
    scenarios: [
      {
            "title": "Cross-Corridor Moves Between Naivasha & Machakos",
            "detail": "Built for households moving between Naivasha and Machakos who want organized wrapping, safe transit, and rooms arranged on arrival."
      },
      {
            "title": "Estate & Plot Access in Machakos",
            "detail": "Checks driveway clearance, stairs, and compound access in advance so offloading and room setup stay on schedule."
      }
],
    destinationAreas: [
      "Machakos Town", "Miwani", "Eastleigh (Machakos)", "Katoloni", "Kariobangi (Machakos)",
      "Mumbuni", "Mutituni", "Kimutwa", "Kyumvi", "Makutano", "Mua Hills",
      "Athi River", "Kitengela", "Joska", "Malaa", "Kangundo", "Tala"
    ],
    routeConditions: "At ~175-190 km (~2-3.5 hours), an early start helps keep highway transit and Machakos room setup smooth within the day.",
    priceDrivers: "Starting from KES 39,350, quotes depend on household volume, truck match, and property or compound access.",
    proof: {
      movesCompleted: 1,
      jobNote: "1 completed Naivasha-Machakos move with enclosed transport, room setup, and M-Pesa payment."
    },
    whatWeHandle: [
      "Same-day two-way moves between Naivasha and Machakos for homes and apartments",
      "Protective wrapping and boxed enclosed transport",
      "Spreading beds, fitting curtains, and arranging kitchen, sitting area, and bedrooms"
    ],
    faqs: [
      {
            "q": "How much does a Naivasha to Machakos move start at?",
            "a": "Moves start from KES 39,350, adjusted for load volume, truck match, and pickup or drop-off access."
      },
      {
            "q": "Is the Naivasha-Machakos move same-day in both directions?",
            "a": "Yes—spanning ~175-190 km (~2-3.5 hours), it operates same-day both ways when started early."
      },
      {
            "q": "What is included once the truck arrives?",
            "a": "Offloading, placing furniture in the kitchen, sitting area, and bedrooms, spreading beds, and fitting curtains."
      }
],
    related: [
      { href: "/naivasha-to-nairobi-movers", label: "Naivasha to Nairobi Movers" },
      { href: "/naivasha-to-mombasa-movers", label: "Naivasha to Mombasa Movers" },
      { href: "/naivasha-to-thika-movers", label: "Naivasha to Thika Movers" },
      { href: "/services/furniture-transport", label: "Furniture & shop furniture transport" }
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
      "Movers in Green Park, Naivasha (7 moves completed). Gated-estate moves for bungalows, guest houses & mansionettes with room setup. Call 0113 769 913.",
    h1: "House Movers in Green Park, Naivasha",
    subheading:
      "Gated-estate moving in Green Park with protective wrapping, room setup, and gate-pass planning.",
    intro:
      "Moving into or out of Green Park in Naivasha takes more than just a truck—estate security rules, gate passes, and compound access shape how smoothly move day runs. With 7 moves completed in Green Park, we wrap, load, transport, and arrange your rooms cleanly.",
    whatWeHandle: [
      "Gated-estate relocations for Green Park bungalows, guest houses, and mansionettes",
      "Wrapping for glass tables, TVs, artwork, mattresses, and delicate household items",
      "Bed and wardrobe disassembly and reassembly plus full room arrangement",
      "Shop-to-home furniture delivery and two-way moves to Nairobi, Nakuru, and other towns"
],
    gatePassParagraphs: [
      "Green Park has controlled estate entry and gate-pass checks, so sharing your move date, truck details, and visitor or resident clearance early prevents gate delays.",
      "Let us know your house size, floors or stairs, and bulky items such as sofa sets or wardrobes so we match the right crew and vehicle."
],
    faqs: [
      {
            "q": "How is house moving priced in Green Park, Naivasha?",
            "a": "Pricing depends on home size, stairs or levels, distance, packing needs, and vehicle size. Share your details for a clear quote paid via M-Pesa."
      },
      {
            "q": "How do gate passes work for moving trucks in Green Park?",
            "a": "Confirm Green Park gate-pass requirements and truck entry rules with estate security ahead of move day so our crew and truck can enter smoothly."
      },
      {
            "q": "Can you move single items or shop-bought furniture to Green Park?",
            "a": "Yes—we handle full houses as well as single furniture pieces and new items bought from local shops."
      },
      {
            "q": "Do you run moves between Green Park and Nairobi or Nakuru?",
            "a": "Yes—we operate two-way moves linking Green Park with Nairobi, Nakuru, and other corridors."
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
      "Movers in Villa View, Naivasha (14 moves completed). Estate & compound moves with careful wrapping, access planning, and room setup. Call 0113 769 913.",
    h1: "House Movers in Villa View, Naivasha",
    subheading:
      "Practical moving and room arrangement in Villa View, Naivasha—built for local streets and compound access.",
    intro:
      "With 14 moves completed in Villa View, we know how local access, compound entry, and room layout affect moving day. Whether you are shifting locally within Naivasha or heading out on a corridor route, we wrap, haul, and set up your rooms without fuss.",
    whatWeHandle: [
      "Home and apartment moves in and out of Villa View, Naivasha",
      "Protective wrapping for furniture, appliances, glass, and breakables",
      "Disassembly and reassembly of beds and wardrobes plus bed spreading and curtain fitting",
      "Kitchen, sitting area, and bedroom organization plus two-way out-of-town moves"
],
    gatePassParagraphs: [
      "If your Villa View compound or estate has gate security, visitor sign-in, or narrow entry turns, share those details when booking so truck positioning is planned ahead.",
      "Tell us how many rooms you have, whether there are stairs or upper levels, and any large items so we assign the right crew and truck."
],
    faqs: [
      {
            "q": "What shapes the cost of moving in Villa View, Naivasha?",
            "a": "Load volume, vehicle match, stairs or compound access, distance, and packing scope determine the quote, settled via M-Pesa."
      },
      {
            "q": "Do I need advance gate clearance in Villa View?",
            "a": "If your compound or estate uses security gates or entry logs, arrange clearance ahead of arrival so offloading starts on time."
      },
      {
            "q": "Will your crew arrange rooms once items are offloaded?",
            "a": "Yes—we place items in the kitchen, sitting area, and bedrooms, spread beds, and fit curtains."
      },
      {
            "q": "Do you handle moves from Villa View to other towns?",
            "a": "Yes—we run two-way moves between Villa View and corridors like Nairobi, Nakuru, Gilgil, and beyond."
      }
],
    ctaText: "Moving in or out of Villa View? Call or WhatsApp 0113 769 913."
  },
  {
    slug: "panda",
    name: "Panda",
    moveCount: SITE_CONFIG.estateMoves.panda,
    metaTitle: "House Movers in Panda, Naivasha | Swift Movers",
    metaDescription:
      "Movers in Panda, Naivasha (9 moves completed). Local & corridor moves in Panda with protective wrapping and full room setup. Call 0113 769 913.",
    h1: "House Movers in Panda, Naivasha",
    subheading:
      "Dependable moving and room setup in Panda, Naivasha—tailored to local compounds and two-way routes.",
    intro:
      "Having completed 9 moves in Panda, we plan around local plot access, compound gates, and household room layouts so moving day stays organized from start to finish. We wrap your items, load securely, and arrange your new rooms on arrival.",
    whatWeHandle: [
      "Residential and small-business moves in and out of Panda, Naivasha",
      "Protective wrapping for sofas, beds, electronics, and kitchenware",
      "Furniture disassembly and reassembly plus spreading beds and fitting curtains",
      "Local Naivasha shifts and two-way moves across Kenyan corridors"
],
    gatePassParagraphs: [
      "If your plot or compound in Panda has gate rules, shared lanes, or limited truck turning space, let us know in advance so we pick the best truck for the approach.",
      "Include your room count, stair or step access, and heavy or fragile pieces when requesting a quote."
],
    faqs: [
      {
            "q": "How do I get a moving quote for Panda, Naivasha?",
            "a": "Share your room count, pickup and drop-off points, access details, and preferred date by form, phone, or WhatsApp; we accept M-Pesa."
      },
      {
            "q": "What should I check about compound access in Panda?",
            "a": "Check gate width, surface/slope conditions, and parking space near the house so our crew can stage safely without long carries."
      },
      {
            "q": "Can you pack and unpack fragile kitchen and bedroom items?",
            "a": "Yes—we provide protective wrapping, load carefully, and set up the kitchen, sitting area, and bedrooms on arrival."
      },
      {
            "q": "Do you move from Panda to Nairobi or Nakuru?",
            "a": "Yes—we run two-way moves connecting Panda with Nairobi, Nakuru, and other routes."
      }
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
export const OVERHAUL_SERVICE_PAGES = {
  "full-house-moving": {
    slug: "full-house-moving",
    breadcrumbLabel: "Full House Moving",
    metaTitle: "Full House Moving in Naivasha: Pack, Move & Settle In",
    metaDescription:
      "Full house moving in Naivasha: we pack, wrap, load, move and set up your rooms, so you sleep in a made bed on day one. Call 0113 769 913.",
    eyebrow: "Full-service home relocation",
    h1: "Full House Moving in Naivasha",
    subheading:
      "We pack it, wrap it, move it and set it up, so you walk into a home that already feels like yours.",
    shortAnswer:
      "Swift Relocation Movers handles the whole house move in Naivasha: packing, disassembling furniture, wrapping, loading, transport, unloading, reassembly and room setup. A uniformed crew arrives with enclosed trucks and materials, and leaves your beds made, curtains hung and kitchenware in the cabinets. Pay by M-Pesa. Call or WhatsApp 0113 769 913.",
    heroChips: [
      "Packing to room setup in one service",
      "Enclosed trucks and wrapped furniture",
      "Monday to Saturday, 24 hours",
      "63 Naivasha moves completed"
    ],
    opening: [
      "Moving is not about the boxes. It is about the first night.",
      "The hard part of moving house is rarely the lifting. It is the landlord's deadline, the children asking where their beds are, and the kettle you cannot find on the first evening. A full house move should take that weight off you. Our job is to get you to the moment you open the wardrobe and your clothes are already hanging there, the beds are made, the curtains are up, and the kitchen is ready to use."
    ],
    audience: [
      {
        title: "Leaving a rental on a deadline",
        text: "The notice ends on the 30th and the new house is waiting. We plan the day so that everything is out and in on schedule."
      },
      {
        title: "Moving with children",
        text: "You want their beds made and the kitchen working before bedtime, not boxes in every room."
      },
      {
        title: "Moving into a bungalow, guest house or mansionette",
        text: "You want it arranged properly, not dropped in the middle of each room."
      },
      {
        title: "Working long hours",
        text: "You cannot spend your weekends packing, wrapping and carrying."
      },
      {
        title: "Moving for a new job or transfer",
        text: "You need the move done in one go, in Naivasha or to another town."
      },
      {
        title: "Helping a parent or relative move",
        text: "You want calm, careful handling of things that matter."
      }
    ],
    steps: {
      before: [
        "You tell us the number of rooms, floors and stairs, large items (sofa sets, wardrobes, fridge, beds), the access to both homes and your preferred date.",
        "We confirm the price, the vehicle and the crew size before move day.",
        "If your estate or building uses gate passes, you approve the pass and confirm our arrival with the security officer. We handle the rest on arrival."
      ],
      during: [
        "The crew arrives, walks through each room with you and agrees what goes where.",
        "Floors, walls and doorways are protected.",
        "Beds, wardrobes and modular furniture are disassembled.",
        "Belongings are packed and boxed. Sofas, mattresses, TVs, glass and appliances are wrapped.",
        "Items are loaded in the right order and secured in the enclosed truck.",
        "The truck is driven to your new home.",
        "Everything is unloaded and carried to the correct room.",
        "Furniture is reassembled and placed.",
        "Rooms are set up: beds spread, curtains fitted, clothes arranged in the wardrobe, shoes on the rack, kitchenware in the kitchen cabinets.",
        "A final walk-through with you before we leave."
      ],
      after: [
        "You walk through each room and tell us what to move.",
        "Anything that is not right is corrected on the spot.",
        "You keep our number for any question about the move."
      ]
    },
    settledNote: {
      heading: 'What "settled" means to us',
      text: "A move is not finished when the truck is empty. It is finished when you do not have to adjust a single thing: clothes in the closet, shoes on the shoe rack, kitchenware in the kitchen cabinets, beds spread and curtains fitted."
    },
    timeBenchmarks: [
      { label: "1 bedroom: packing, boxing, wrapping and loading", value: "About 1.5 hours" },
      { label: "2 bedrooms: packing, boxing, wrapping and loading", value: "About 2.5 hours" },
      { label: "3 bedrooms: packing, boxing, wrapping and loading", value: "About 3 hours" }
    ],
    timeNotes:
      "These are working benchmarks for our crews. To that you add the drive (short between Naivasha estates, longer to another town) and the time to unpack and arrange. A real example: a 2 bedroom move from Villa View to Nakuru took 2 hours to pack, box, wrap and load, about 3 hours in heavy traffic, and 2 hours to unpack and arrange. That is 7 hours from the first box to a settled, move in ready home. What changes the time: floor level and stairway layout, how close the truck can park, and traffic.",
    included: [
      "Packing, boxing and labelling",
      "Protective wrapping for sofas, mattresses, TVs, glass, appliances and kitchenware",
      "Disassembly and reassembly of beds, wardrobes and standard furniture",
      "Loading, securing and transport in enclosed trucks",
      "Careful offloading and carrying to the right room",
      "Room setup: beds spread, curtains fitted, kitchen, wardrobe and shoe rack organised"
    ],
    notIncluded: [
      "TV mounting, internet, DSTV, solar panel and flood light installation. We can help you organise these within Naivasha.",
      "Plumbing, electrical rewiring and fixed wall installations beyond basic room setup",
      "Hazardous, illegal, perishable or unsealed items",
      "Anything outside the agreed scope, unless confirmed before loading"
    ],
    protection: [
      "Protective blankets and stretch wrap on furniture and mattresses",
      "Corner guards and straps to prevent rubbing and movement in transit",
      "Floor, wall and doorway protection while carrying",
      "Multi-layer wrapping for TVs, glass and mirrors",
      "Enclosed (boxed) trucks, so your things are not exposed to dust or rain"
    ],
    priceFactors: [
      "Home size and the amount of furniture and belongings",
      "Floors, stairs, and whether there is a lift",
      "Distance between the two homes and how close the truck can get",
      "Whether you want us to pack, or only move what you have packed",
      "Vehicle size and crew size",
      "For moves out of Naivasha, see our route pages for confirmed starting prices."
    ],
    priceTable: [],
    access: [
      "Many gated estates and apartments require a gate pass or advance notice to security. You, as the client, approve the gate pass and confirm our arrival with the security officer. The pass, permit and security check takes about 5 minutes, and our entry and exit times are recorded.",
      "We move households in bungalows, guest houses and mansionettes, and we have worked in estates such as Green Park, Villa View and Panda."
    ],
    checklist: [
      "Confirm the date, arrival window and gate pass.",
      "Tell us about stairs, narrow doors and large items.",
      "Pack a first night bag: toiletries, phone chargers, medicine, a change of clothes, bedding.",
      "Keep documents, jewellery, cash and valuables with you.",
      "Defrost the fridge and drain the washing machine the day before.",
      "Clear the pathways and the parking space for the truck.",
      "Arrange care for young children and pets on the day.",
      "Decide where each room's furniture should go in the new home.",
      "Have your payment ready (M-Pesa).",
      "Keep our number saved: 0113 769 913."
    ],
    mistakes: [
      "Booking at the last minute in the last week of the month, when many people move",
      "Not telling the crew about stairs, narrow doors or a large fridge",
      "Leaving the gate pass until move day",
      "Assuming installations such as TV mounting, DSTV or solar are included",
      "Packing medicine, documents and chargers in the boxes"
    ],
    proof: {
      movesCount: 63,
      movesLabel: "63 local moves completed in Naivasha",
      note: "",
      photo: null,
      review: null
    },
    faqs: [
      {
        q: "How much does a full house move cost in Naivasha?",
        a: "The price depends on home size, floors and stairs, distance, packing needs, vehicle and crew size. We confirm the price before move day."
      },
      {
        q: "How long does a full house move take?",
        a: "Packing and loading take about 1.5 hours for a 1 bedroom, 2.5 hours for a 2 bedroom and 3 hours for a 3 bedroom. Add the drive and about 2 hours to unpack and arrange a 2 bedroom."
      },
      {
        q: "Do you pack for me, or do I pack?",
        a: "Both. We can pack everything, or move only what you have packed. We recommend that we pack kitchenware, TVs and glass."
      },
      {
        q: "Do you take furniture apart and put it back together?",
        a: "Yes. We disassemble and reassemble beds, wardrobes and standard furniture, and place them in their rooms."
      },
      {
        q: "Do I need a gate pass for the truck?",
        a: "Yes, in most gated estates. You approve it and tell the security officer in advance. The check takes about 5 minutes."
      },
      {
        q: "What is not included?",
        a: "TV mounting, internet, DSTV, solar and flood light installation, plumbing and electrical work, and hazardous or perishable items. We can help you organise some of these."
      },
      {
        q: "How far ahead should I book?",
        a: "A few days ahead is ideal. We are open Monday to Saturday, 24 hours, and take short notice and same day moves when trucks and crew are free."
      },
      {
        q: "Can you move me out of Naivasha?",
        a: "Yes. We run two way routes to Nairobi, Nakuru, Gilgil and other towns. See our route pages for prices and times."
      },
      {
        q: "How do I pay?",
        a: "By M-Pesa."
      }
    ],
    related: {
      services: ["packing-and-wrapping", "same-building-moves", "furniture-transport"],
      routes: ["naivasha-to-nairobi-movers", "naivasha-to-nakuru-movers", "naivasha-to-gilgil-movers"],
      estates: ["green-park", "villa-view", "panda"]
    },
    image: {
      src: "/Images/Swift Movers Team Unloading a Truck.webp",
      alt: "Swift Relocation Movers crew unloading household items from a moving truck in Naivasha"
    },
    cta: "Tell us about your move and get a quote today. Call or WhatsApp 0113 769 913, Monday to Saturday, 24 hours.",
    formCategory: "local_naivasha",
    lastUpdated: "2026-12-12"
  },
  "same-building-moves": {
    slug: "same-building-moves",
    breadcrumbLabel: "Same-Building Moves",
    metaTitle: "Same-Building Moves in Naivasha: Apartment & Compound Shifts",
    metaDescription:
      "Moving to another unit in your block, court or compound in Naivasha? We wrap, carry and arrange it all, stairs included. Call 0113 769 913.",
    eyebrow: "Same block, same compound, same home",
    h1: "Same-Building and Apartment Moves in Naivasha",
    subheading:
      "A short move can be the hardest kind. We take the stairs, the doors and the stress out of it.",
    shortAnswer:
      "Swift Relocation Movers moves you to another unit in the same apartment block, court or compound in Naivasha, or rearranges your current home. We wrap furniture, carry it safely on stairs, disassemble beds and wardrobes that will not fit through narrow doors, and set your rooms up again. Call or WhatsApp 0113 769 913.",
    heroChips: [
      "Stairs and narrow doors handled",
      "Floors, walls and doorways protected",
      "Same-day when crew slots are open",
      "Monday to Saturday, 24 hours"
    ],
    opening: [
      "Moving to the flat upstairs or the house across the compound sounds easy. It is not. The distance is short, but everything still has to be packed, wrapped and carried through corridors, stairwells and doors that were not made for a wardrobe or a fridge. Your neighbours are watching, the caretaker needs notice, and you still want to sleep in a made bed that evening. We do the carrying, the protecting and the setting up, so it is done properly in a day."
    ],
    audience: [
      {
        title: "Moving to another unit in your block or court",
        text: "Bigger, smaller, or a different floor."
      },
      {
        title: "Landlord moving you to another unit",
        text: "You want it done quickly, without damage that could cost your deposit."
      },
      {
        title: "Moving to another house in the same compound",
        text: "Shifting within the same compound with full room setup."
      },
      {
        title: "Changing the layout where you live",
        text: "New bedroom set, a different arrangement, or after repainting or repairs."
      },
      {
        title: "Moving heavy items between rooms",
        text: "A wardrobe, a sofa set, a fridge, a washing machine, or a cooker."
      },
      {
        title: "Making the home easier to live in",
        text: "For example, moving a parent's bed to the ground floor."
      }
    ],
    rearrangeNote: {
      heading: "Rearranging inside your own home",
      text: "If you are not changing address at all, we still do the whole job: we carry heavy furniture between rooms, take apart and reassemble beds and wardrobes, place new furniture where you want it, and arrange the bedroom, sitting area and kitchen so the room works the way you planned."
    },
    steps: {
      before: [
        "You tell us the details: where from and to, floors, stairs or lift, the biggest items, and your preferred date and time.",
        "We confirm a price and a crew before the day."
      ],
      during: [
        "We protect the route: floors, walls, doorways and stair corners are covered.",
        "We wrap and carry: furniture is wrapped and carried safely. Fridges, washing machines, cookers and sofa sets are moved on stairs with care. Beds and wardrobes that cannot pass narrow stairwells are disassembled.",
        "We reassemble and set up: furniture is put back together and placed in each room. Beds are spread, curtains fitted, kitchen and wardrobe arranged.",
        "We walk through with you and correct anything that is not right."
      ],
      after: []
    },
    timeBenchmarks: [],
    timeNotes:
      "The time and price depend on the number of rooms, how many floors and stairs there are, whether there is a lift, and how much needs disassembling.",
    included: [
      "Packing and wrapping of furniture, appliances and fragile items",
      "Disassembly and reassembly of furniture",
      "Carrying between units, floors or rooms",
      "Placement and room setup: beds spread, curtains fitted, kitchen and wardrobe arranged"
    ],
    notIncluded: [
      "TV mounting, internet, DSTV, solar and flood light installation",
      "Plumbing and electrical work",
      "Hazardous, illegal or perishable items",
      "Anything outside the agreed scope, unless confirmed before we start"
    ],
    protection: [
      "Protective blankets and stretch wrap for furniture, corners and doorways",
      "Safe stair carry for fridges, washing machines, cookers and sofa sets",
      "Disassembly for beds and wardrobes that cannot clear a narrow stairwell",
      "Floor and wall protection along the whole route"
    ],
    priceFactors: [
      "Number of rooms and how many floors and stairs there are",
      "Whether there is a lift and how much needs disassembling",
      "Vehicle size and crew size"
    ],
    priceTable: [],
    access: [
      "Many blocks and courts ask you to tell the caretaker or management in advance, book the lift, or move within set hours. Check your building's rules and share them when you book so we can plan around them."
    ],
    checklist: [
      "Tell the caretaker or management about the date and time.",
      "Book the lift if there is one.",
      "Clear the corridor and stairs of shoes, pot plants and bins.",
      "Measure the doors and stairwell if you have a large item.",
      "Keep valuables, documents and medicine with you.",
      "Decide where each large item will go in the new unit."
    ],
    mistakes: [],
    proof: {
      movesCount: null,
      movesLabel: "",
      note: "",
      photo: null,
      review: null
    },
    faqs: [
      {
        q: "How much does a same-building move cost in Naivasha?",
        a: "The price depends on the number of rooms, floors, stairs or lift, and how much we must disassemble. We confirm the price before the move."
      },
      {
        q: "Can you move just a few heavy items?",
        a: "Yes. We can move a single wardrobe, fridge or sofa set, or the whole home."
      },
      {
        q: "Do you disassemble beds and wardrobes?",
        a: "Yes, when they cannot pass narrow doors or stairwells. We reassemble them in the new place."
      },
      {
        q: "Can you do it the same day?",
        a: "Yes, when crew slots are open. Call us on 0113 769 913."
      },
      {
        q: "Will you damage the walls and floors?",
        a: "We protect floors, walls and doorways with blankets and wrap, and carry on stairs with care."
      },
      {
        q: "Can you rearrange my home without moving me?",
        a: "Yes. We move, assemble and place furniture to match your new layout."
      },
      {
        q: "Are TV mounting and internet installation included?",
        a: "No. We can help you organise them within Naivasha."
      }
    ],
    related: {
      services: ["full-house-moving", "packing-and-wrapping", "furniture-transport"],
      routes: [],
      estates: ["green-park", "villa-view", "panda"]
    },
    image: {
      src: "/Images/Swift Movers Team.webp",
      alt: "Swift Relocation Movers crew ready for apartment and compound shifts in Naivasha"
    },
    cta: "Moving across the compound or rearranging your home? Call or WhatsApp 0113 769 913 for a quote.",
    formCategory: "local_naivasha",
    lastUpdated: "2026-12-12"
  },
  "packing-and-wrapping": {
    slug: "packing-and-wrapping",
    breadcrumbLabel: "Packing & Wrapping",
    metaTitle: "Packing & Wrapping in Naivasha: TVs, Glass & Furniture",
    metaDescription:
      "Professional packing and wrapping in Naivasha for TVs, glass, furniture and household goods, ready for courier, storage or transport. Call 0113 769 913.",
    eyebrow: "Packing and wrapping only",
    h1: "Packing and Wrapping Services in Naivasha",
    subheading:
      "Protect what matters before it travels, ships or sits in storage.",
    shortAnswer:
      "Swift Relocation Movers packs and wraps TVs, glass, mirrors, furniture, kitchenware and household goods in Naivasha, whether you are sending them by courier, putting them in storage or moving them yourself. We bring the wrapping materials, wrap each item in layers, label everything and hand it over ready to travel. Call or WhatsApp 0113 769 913.",
    heroChips: [
      "Wrapping materials supplied",
      "Multi-layer protection for TVs and glass",
      "Labelled and sealed",
      "Anywhere in Naivasha"
    ],
    opening: [
      "Things break in the small moments. A TV carried without a cover. A glass tabletop in one loose blanket. A sofa left uncovered in a dusty store room. Most of us only think about packing when something is already cracked. Good packing costs far less than replacing what breaks, and it gives you peace of mind while your things travel, ship or wait in storage."
    ],
    audience: [
      {
        title: "Sending items by courier, bus or lorry",
        text: "You want fragile and boxed goods to arrive in one piece."
      },
      {
        title: "Putting furniture or belongings into storage",
        text: "You want items protected from dust and moisture."
      },
      {
        title: "Moving with your own vehicle or a hired pickup",
        text: "You only need the packing done properly."
      },
      {
        title: "Protecting high-risk items",
        text: "You own a TV, mirror, glass table, artwork or electronics that you do not want to risk."
      },
      {
        title: "Newly bought furniture",
        text: "You bought new furniture and need it wrapped before it is moved."
      },
      {
        title: "Partial house packing",
        text: "You are moving house and want the fragile items packed by professionals while you handle the rest."
      },
      {
        title: "Selling or sending an item to another town",
        text: "You need secure wrapping for a buyer in another town."
      }
    ],
    itemsPacked: {
      heading: "What we pack and wrap",
      items: [
        "LED and OLED TVs",
        "Mirrors, glass tabletops and glass dining sets",
        "Artwork and framed pictures",
        "Kitchenware and glassware",
        "Electronics and small appliances",
      "Office workstations, monitors, printers, POS terminals and archived files",
        "Sofas, armchairs and mattresses",
        "Beds, wardrobes, tables and modular furniture",
        "Books, clothes and household essentials, boxed and labelled"
      ]
    },
    steps: {
      before: [],
      during: [
        "You tell us what needs packing and where it is going (courier, storage, road transport).",
        "We choose the right materials for each item.",
        "We wrap in layers, pad the corners, box and seal.",
        "We label each package with its contents and handling instructions.",
        "We hand it over ready to travel. If you also want it moved, we can do that through our other services."
      ],
      after: []
    },
    tvGuide: {
      heading: "How to pack a TV safely (or let us do it)",
      steps: [
        "Use the original box and foam if you still have them.",
        "Unplug the TV and remove the cables and the stand.",
        "Cover the screen with soft material and never press on it.",
        "Wrap the whole set in layers and protect the corners.",
        "Put it in a box that fits snugly, with no loose space.",
        "Carry and transport it upright, never flat, and never put anything on top."
      ]
    },
    timeBenchmarks: [],
    timeNotes: "",
    included: [
      "Wrapping and packing materials",
      "Packing at your home or premises in Naivasha",
      "Labelling and sealing",
      "Standalone packing or bundled with home and office relocation"
    ],
    notIncluded: [
      "Hazardous, illegal or perishable items"
    ],
    protection: [
      "Multi-layer wrapping for LED and OLED TVs, mirrors, glass dining tops and artwork",
      "Labelled packing for kitchenware, books, clothes and household essentials",
      "Furniture stretch-wrapping for dust and moisture protection during storage",
      "Protective blankets and corner guards for furniture"
    ],
    priceFactors: [
      "The number and size of the items",
      "How fragile they are and the materials they need",
      "The time needed at your home or premises"
    ],
    priceTable: [],
    access: [],
    checklist: [],
    mistakes: [],
    proof: {
      movesCount: null,
      movesLabel: "",
      note: "",
      photo: null,
      review: null
    },
    faqs: [
      {
        q: "Do you pack offices as well as homes?",
        a: "Yes. We pack home and office items?either standalone for packing-only jobs or bundled into full residential and commercial relocations across Naivasha and Kenya."
      },
      {
        q: "How much does packing and wrapping cost in Naivasha?",
        a: "The price depends on the number and size of items and the materials needed. We confirm the price before starting."
      },
      {
        q: "Can you pack just one TV or one piece of furniture?",
        a: "Yes. We pack single items as well as whole rooms."
      },
      {
        q: "Do you bring the materials?",
        a: "Yes. We bring protective wrapping materials for furniture, appliances and delicate items."
      },
      {
        q: "Can you pack items for courier?",
        a: "Yes. We wrap and box them securely. Courier companies set their own packaging rules, so check yours and tell us."
      },
      {
        q: "Can you pack for storage?",
        a: "Yes. We stretch-wrap furniture to protect it from dust and moisture."
      },
      {
        q: "Do you pack at my house?",
        a: "Yes, across all Naivasha neighbourhoods."
      },
      {
        q: "Can you also move the items?",
        a: "Yes, through our full house moving, same-building and furniture transport services."
      },
      {
        q: "How soon can you come?",
        a: "A few days ahead is ideal. We are open Monday to Saturday, 24 hours, and take short notice jobs when crew is free."
      }
    ],
    related: {
      services: ["full-house-moving", "furniture-transport", "office-relocation"],
      routes: ["naivasha-to-nairobi-movers", "naivasha-to-nakuru-movers"],
      estates: []
    },
    gallery: [
      {
        src: "/Images/3ply and 5ply packaging boxes.webp",
        alt: "Swift Movers packing and wrapping materials in Naivasha: 3-ply and 5-ply boxes, soft cushion roll, corrugated cover and tape",
        caption: "3-ply & 5-ply boxes with wrapping essentials"
      },
      {
        src: "/Images/Packaging Boxes.webp",
        alt: "Stacked and sealed 3-ply and 5-ply moving boxes ready for labelling and dispatch",
        caption: "Sealed moving cartons"
      },
      {
        src: "/Images/packing-boxes.webp",
        alt: "Flat-packed corrugated cartons alongside an assembled box for household packing",
        caption: "Flat-pack & assembled cartons"
      },
      {
        src: "/Images/Packing Containers.webp",
        alt: "Stackable plastic packing containers for household goods and room organization",
        caption: "Plastic packing containers"
      },
      {
        src: "/Images/Stackable Plastic Storage.webp",
        alt: "Assorted stackable plastic storage containers for bulky and light household items",
        caption: "Stackable storage containers"
      }
    ],
    image: {
      src: "/Images/Swift Movers Packaging.webp",
      alt: "Swift Relocation Movers team wrapping household items for safe transport in Naivasha"
    },
    cta: "Need something packed properly? Call or WhatsApp 0113 769 913 for a quote.",
    formCategory: "local_naivasha",
    lastUpdated: "2026-12-29"
  },
  "office-relocation": {
    slug: "office-relocation",
    breadcrumbLabel: "Office Relocation",
    metaTitle: "Office Relocation in Naivasha: Minimal-Downtime Business Moves",
    metaDescription:
      "Office, shop and clinic relocation in Naivasha: labelled packing, protected equipment, planned for minimal downtime. Call 0113 769 913 for a quote.",
    eyebrow: "Office and commercial relocation",
    h1: "Office Relocation in Naivasha",
    subheading:
      "Move your business without losing your week.",
    shortAnswer:
      "Swift Relocation Movers relocates offices, shops, clinics and business premises in Naivasha and to other Kenyan towns. We label and pack desks, files and equipment, wrap monitors, printers and POS terminals, and plan the move to reduce downtime, including after-hours and Saturday windows. Call or WhatsApp 0113 769 913 for a quote.",
    heroChips: [
      "Workstations labelled",
      "Equipment wrapped and protected",
      "After-hours and Saturday planning",
      "Naivasha and Kenya-wide"
    ],
    opening: [
      "The move should be the shortest part of your week. When a business moves, every hour of downtime is an hour of missed sales and unanswered customers. Staff want to know where their desks are on Monday morning. You want your files, screens and equipment to arrive intact and in the right place. We plan the move around your business, label everything by workstation, and set the space up so people can get back to work."
    ],
    audience: [
      {
        title: "Small office moving to a new building or floor",
        text: "Structured workstation packing and placement with minimal disruption."
      },
      {
        title: "Shop moving to a better location",
        text: "Coordinated moving for commercial premises and fixtures."
      },
      {
        title: "Clinic or professional practice",
        text: "Careful handling for business premises, equipment and records."
      },
      {
        title: "Lease ended with a firm deadline",
        text: "Scheduled relocation so you hand over on time."
      },
      {
        title: "Growing team needing a bigger space",
        text: "Organized layout placement across workstations and rooms."
      },
      {
        title: "Closing a branch and consolidating",
        text: "Planned transfer into one location in Naivasha or another town."
      }
    ],
    steps: {
      before: [
        "Plan: we walk through the premises, list the furniture and equipment, agree on a floor plan and labelling scheme, and set a schedule.",
        "Your part: ask staff to pack personal items, back up your data, and make sure power and internet are ready at the new premises."
      ],
      during: [
        "Pack: we label each workstation, box files and archives, and wrap monitors, printers, POS terminals and servers.",
        "Move: we load in the right order, secure the load and transport it, in Naivasha or to another town.",
        "Set up: we place desks, chairs, cabinets and boxes where the plan says, so your team can start work."
      ],
      after: []
    },
    officeItems: {
      heading: "What we move",
      items: [
        "Desks, ergonomic chairs and shelving",
        "Filing cabinets and archives",
        "Monitors, printers, POS terminals and servers (wrapped and protected)",
        "Shop fixtures and display items"
      ]
    },
    downtimeTips: {
      heading: "Planning to keep downtime low",
      items: [
        "Move after hours or on a Saturday where possible.",
        "Label every workstation and give each staff member a matching label.",
        "Choose one person in your team to coordinate with us.",
        "Share the floor plan of the new space in advance.",
        "Back up all data the day before.",
        "Tell customers and suppliers about the move date."
      ]
    },
    timeBenchmarks: [],
    timeNotes:
      "Closure time depends on size and layout. A well planned move after hours or on a Saturday can keep closure to a minimum.",
    included: [
      "Labelled packing for desks, chairs, cabinets and archives",
      "Protective wrapping for monitors, printers, POS terminals and servers",
      "Loading, securing, transport and offloading",
      "Placement of furniture and boxes according to your plan",
      "Two way commercial transport between Naivasha, Nairobi, Nakuru and other towns"
    ],
    notIncluded: [
      "Internet, network and DSTV installation",
      "Electrical rewiring and fixed wall installations",
      "Computer reconnection at the new office",
      "Data backup. This is the client's responsibility.",
      "Hazardous, illegal or perishable items"
    ],
    protection: [
      "Protective wrapping for monitors, printers, POS terminals and servers",
      "Workstation labelling and floor plan placement",
      "Secured commercial loading and transport"
    ],
    priceFactors: [
      "Size of the premises and the number of workstations",
      "Floors, stairs and lift access",
      "Distance between the old and new premises",
      "Heavy or specialised items",
      "After hours or Saturday scheduling",
      "Vehicle and crew size"
    ],
    priceTable: [],
    access: [],
    checklist: [
      "Appoint one coordinator.",
      "Give us the floor plan of the new premises.",
      "Label workstations and ask staff to clear desks.",
      "Back up all data and keep the backup off site.",
      "Tell the landlord or building management and arrange access and parking.",
      "Notify customers and suppliers.",
      "Confirm the date, arrival time and any gate pass requirements."
    ],
    mistakes: [],
    proof: {
      movesCount: null,
      movesLabel: "",
      note: "",
      photo: null,
      review: null
    },
    faqs: [
      {
        q: "How long will my office be closed?",
        a: "It depends on size and layout. A well planned move after hours or on a Saturday can keep closure to a minimum."
      },
      {
        q: "Can you move on a Saturday or after hours?",
        a: "Yes. We schedule office moves Monday to Saturday and plan after hours or Saturday windows to reduce downtime."
      },
      {
        q: "Do you move computers, servers and POS terminals?",
        a: "Yes. We wrap and protect them. Data backup and network setup are your responsibility."
      },
      {
        q: "Do you reconnect the computers at the new office?",
        a: "No. Computer reconnection and network setup are not included."
      },
      {
        q: "How much does an office move cost in Naivasha?",
        a: "The price depends on size, workstations, floors, distance and schedule. We confirm the price after a walk through."
      },
      {
        q: "Can you move my shop?",
        a: "Yes. We move shops, including fixtures and display items."
      },
      {
        q: "Can you move my office to Nairobi or Nakuru?",
        a: "Yes. We run two way commercial transport between Naivasha, Nairobi, Nakuru and beyond."
      }
    ],
    related: {
      services: ["packing-and-wrapping", "full-house-moving", "container-and-flatbed-transport"],
      routes: ["naivasha-to-nairobi-movers", "naivasha-to-nakuru-movers"],
      estates: []
    },
    image: {
      src: "/Images/Swift Movers Team Loading Lorry.webp",
      alt: "Swift Relocation Movers crew loading commercial and office equipment in Naivasha"
    },
    cta: "Planning an office move? Call or WhatsApp 0113 769 913 for a walk-through and quote.",
    formCategory: "commercial_office",
    lastUpdated: "2026-12-12"
  },
  "furniture-transport": {
    slug: "furniture-transport",
    breadcrumbLabel: "Furniture Transport",
    metaTitle: "Furniture & Shop Furniture Transport in Naivasha | Swift Movers",
    metaDescription:
      "Safe furniture and shop furniture transport in Naivasha: sofas, dining sets, beds, appliances and showroom pickups delivered and placed. Call 0113 769 913.",
    eyebrow: "Home & showroom furniture delivery",
    h1: "Furniture and Shop Furniture Transport in Naivasha",
    subheading:
      "Move single pieces, full room sets or new shop buys safely without scratching walls or doors.",
    shortAnswer:
      "Swift Relocation Movers transports household furniture and newly bought shop furniture in Naivasha and along Kenyan routes. We wrap sofas, beds, tables, glass and appliances, load them securely, carry them into your room, and place them where you want. Pay by M-Pesa. Call or WhatsApp 0113 769 913.",
    heroChips: [
      "Existing and newly bought furniture",
      "Wrapped and carried into your room",
      "Right-sized vehicle matched to load",
      "Monday to Saturday, 24 hours"
    ],
    opening: [
      "A single sofa, bed or wardrobe can be harder to move than a whole room. It is bulky in the doorway, heavy on the stairs, and easy to scuff against a frame or wall when hurried. Whether you are moving furniture between rooms or picking up a new set from a shop, we handle the wrapping, lifting and placement cleanly."
    ],
    audience: [
      {
        title: "Bought new furniture from a shop or showroom",
        text: "You want it collected, wrapped, carried inside and placed in the room without waiting days or risking damage."
      },
      {
        title: "Moving single or bulky household pieces",
        text: "Sofa sets, beds, wardrobes, dining tables, coffee tables, fridges, cookers or washing machines."
      },
      {
        title: "Selling or sending furniture to another town",
        text: "You need secure wrapping and transport to a buyer or family member in Naivasha or another corridor."
      },
      {
        title: "Replacing or upgrading one room",
        text: "Bringing in new furniture and shifting old pieces to another room or address."
      },
      {
        title: "Shop or workshop deliveries",
        text: "Moving display pieces, tables, chairs or stock between premises and customers."
      },
      {
        title: "Tight doors, corridors or stairs",
        text: "You need careful manoeuvring and disassembly where a large piece will not clear a tight turn."
      }
    ],
    steps: {
      before: [
        "Tell us what items you are moving, their approximate sizes, pickup and drop-off points, floor or stair details, and your preferred time.",
        "We confirm the vehicle match, crew size and price before dispatch."
      ],
      during: [
        "We protect corners, edges, glass and finished surfaces with blankets, wrap and guards.",
        "Where needed, we disassemble bulky pieces so they pass doors and stairs safely.",
        "We load and secure the items in a vehicle matched to the load.",
        "We carry the pieces into the destination room, reassemble if needed, and place them where you direct."
      ],
      after: [
        "Check placement and assembly in the room before our crew wraps up."
      ]
    },
    timeBenchmarks: [],
    timeNotes:
      "Timing depends on item count and size, stair or doorway clearance, distance between pickup and drop-off, and shop or estate access.",
    included: [
      "Protective wrapping and corner protection for furniture and appliances",
      "Loading, securing and transport between agreed locations",
      "Carrying inside and room placement, plus basic reassembly where taken apart"
    ],
    notIncluded: [
      "Custom carpentry, structural repairs or wall mounting",
      "Unscheduled extra stops or items added after dispatch without prior confirmation",
      "Hazardous, illegal or perishable items"
    ],
    protection: [
      "Protective blankets, stretch wrap and corner guards on furniture and edges",
      "Careful handling for glass tops, mirrors, sofas, beds and appliances",
      "Load securing straps so pieces do not shift in transit"
    ],
    priceFactors: [
      "Number and size of the furniture pieces or appliances",
      "Whether items are existing household pieces or new shop pickups",
      "Stairs, narrow doorways, tight turns or long carry distances",
      "Pickup and drop-off distance in Naivasha or on intercity routes"
    ],
    priceTable: [],
    access: [
      "Share gate pass details, shop release instructions, compound entry rules and stair or lift details ahead of time so the crew and truck are cleared on arrival."
    ],
    checklist: [
      "Confirm the item list, dimensions or set size, and pickup/drop-off addresses.",
      "Share shop or estate gate pass and security details in advance.",
      "Clear pathways, doorways and parking space for loading and unloading.",
      "Decide which room and spot each piece should go into.",
      "Have M-Pesa ready for payment."
    ],
    mistakes: [
      "Not mentioning tight stairwells, narrow doors or upper floors before dispatch",
      "Leaving shop release or gate pass approval until the truck arrives",
      "Booking a vehicle too small for long sofas, wardrobes or dining sets"
    ],
    proof: {
      movesCount: null,
      movesLabel: "",
      note: "",
      photo: null,
      review: null
    },
    faqs: [
      {
        q: "Can you collect newly bought furniture from a shop?",
        a: "Yes. Share the shop location, item details and your delivery address so we can match the right vehicle and schedule."
      },
      {
        q: "Do you carry furniture inside and place it in the right room?",
        a: "Yes. We bring the items inside to your chosen room rather than leaving them at the gate or doorway."
      },
      {
        q: "Do you wrap furniture before moving it?",
        a: "Yes. We use protective blankets, wrap and corner protection suited to the furniture type."
      },
      {
        q: "Can you move furniture between Naivasha and other towns?",
        a: "Yes. We operate in Naivasha as well as two-way corridors such as Nairobi and Nakuru."
      },
      {
        q: "How do I pay for furniture transport?",
        a: "By M-Pesa."
      }
    ],
    related: {
      services: ["full-house-moving", "packing-and-wrapping", "same-building-moves"],
      routes: ["naivasha-to-nairobi-movers", "naivasha-to-nakuru-movers", "naivasha-to-gilgil-movers"],
      estates: ["green-park", "villa-view", "panda"]
    },
    image: {
      src: "/Images/Swift Movers Team Loading Lorry.webp",
      alt: "Swift Relocation Movers crew loading furniture and cargo onto a moving truck in Naivasha"
    },
    cta: "Need furniture moved or picked up from a shop? Call or WhatsApp 0113 769 913 for a quote.",
    formCategory: "local_naivasha",
    lastUpdated: "2026-12-17"
  },
  "container-and-flatbed-transport": {
    slug: "container-and-flatbed-transport",
    breadcrumbLabel: "Container & Flatbed Transport",
    metaTitle: "Container & Flatbed Transport in Naivasha | Swift Movers",
    metaDescription:
      "Container and flatbed transport in Naivasha: hydraulic lift flatbed loading for containers plus truck and cargo haulage. Call 0113 769 913.",
    eyebrow: "Container & heavy cargo transport",
    h1: "Container and Flatbed Transport in Naivasha",
    subheading:
      "Structured container and cargo transport with clear load, route and access planning.",
    shortAnswer:
      "Swift Relocation Movers coordinates container transport using flatbeds equipped with a hydraulic lift to load containers onto the flatbed, alongside cargo transport in Naivasha and across Kenyan routes. Share your container or cargo size, route and site access for a quote. Call or WhatsApp 0113 769 913.",
    heroChips: [
      "Flatbed with hydraulic lift for containers",
      "Naivasha and intercity corridor coverage",
      "Clear site and access coordination",
      "Monday to Saturday, 24 hours"
    ],
    opening: [
      "Container and heavy cargo movements depend on preparation before the truck rolls. Clear load specs, safe ground and turning space, and advance site coordination keep loading and transit orderly from start to finish."
    ],
    audience: [
      {
        title: "Container movements requiring hydraulic flatbed loading",
        text: "Moving containers using a flatbed truck fitted with a hydraulic lift to load the container onto the flatbed."
      },
      {
        title: "Commercial, industrial or project cargo",
        text: "Transporting bulky or non-standard goods between sites, yards or towns."
      },
      {
        title: "Scheduled corridor hauls",
        text: "Moving goods between Naivasha and key towns such as Nairobi, Nakuru or other routes."
      },
      {
        title: "Businesses needing planned dispatch",
        text: "Coordinating pickup and drop-off windows with site contacts and security."
      }
    ],
    steps: {
      before: [
        "Share the container or cargo details, dimensions/weight estimate, pickup and drop-off locations, site access conditions and target date.",
        "We confirm equipment suitability, schedule and quote ahead of dispatch."
      ],
      during: [
        "Arrive at the pickup site, check clearance and load the container or cargo using the hydraulic lift flatbed setup.",
        "Secure the load for road transit and transport along the agreed route.",
        "Offload and position at the destination site according to agreed instructions."
      ],
      after: [
        "Confirm load placement and site completion before departure."
      ]
    },
    timeBenchmarks: [],
    timeNotes:
      "Total time depends on loading and offloading conditions at both sites, container or cargo handling, road distance and traffic along the route.",
    included: [
      "Flatbed transport with hydraulic lift capability for loading containers onto the flatbed",
      "Route transport between confirmed pickup and drop-off points",
      "Standard load securing for road movement"
    ],
    notIncluded: [
      "Custom rigging or specialized crane work beyond the agreed hydraulic flatbed setup",
      "Unapproved hazardous, restricted or overweight loads outside vehicle limits",
      "Site permits or third-party yard fees unless explicitly agreed"
    ],
    protection: [
      "Controlled hydraulic lifting and flatbed positioning",
      "Load strapping and securing before highway or local transit",
      "Pre-dispatch check of ground clearance and site access"
    ],
    priceFactors: [
      "Container or cargo size, weight and handling requirements",
      "Distance between pickup and drop-off locations",
      "Ground conditions, turning space and loading/offloading time at each site",
      "Scheduling window and route conditions"
    ],
    priceTable: [],
    access: [
      "Confirm truck entry width, ground firmness, overhead clearance, gate passes and on-site contact details at both ends before dispatch."
    ],
    checklist: [
      "Confirm container or cargo specifications, pickup address and drop-off address.",
      "Verify truck turning space, ground stability and overhead clearance at both sites.",
      "Arrange gate passes, yard release and on-site supervisors in advance.",
      "Have payment details (M-Pesa) ready per agreed terms."
    ],
    mistakes: [
      "Assuming tight yards or soft ground can take a heavy truck without checking access first",
      "Leaving site gate passes or release paperwork until arrival",
      "Underestimating loading or offloading time on site"
    ],
    proof: {
      movesCount: null,
      movesLabel: "",
      note: "",
      photo: null,
      review: null
    },
    faqs: [
      {
        q: "How do you load containers onto the flatbed?",
        a: "We use a flatbed equipped with a hydraulic lift to load containers onto the flatbed safely when site access and load specs match."
      },
      {
        q: "What details do I need to share for a quote?",
        a: "Share the container or cargo details, pickup and drop-off locations, site access notes and preferred date."
      },
      {
        q: "Do you operate outside Naivasha?",
        a: "Yes. We coordinate transport in Naivasha as well as along major Kenyan routes."
      },
      {
        q: "How do I pay?",
        a: "By M-Pesa."
      }
    ],
    related: {
      services: ["office-relocation", "furniture-transport", "full-house-moving"],
      routes: ["naivasha-to-nairobi-movers", "naivasha-to-nakuru-movers", "naivasha-to-mombasa-movers"],
      estates: []
    },
    image: {
      src: "/Images/Flatbed with Hydraulic Lift for Containers.webp",
      alt: "Flatbed truck with lift capability positioned for container transport"
    },
    cta: "Need container or flatbed transport? Call or WhatsApp 0113 769 913 for a quote.",
    formCategory: "local_naivasha",
    lastUpdated: "2026-12-17"
  }
};
