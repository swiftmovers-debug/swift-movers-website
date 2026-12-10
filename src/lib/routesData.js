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