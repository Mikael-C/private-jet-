export interface AircraftPhoto {
  url: string;
  label: string;
  description: string;
}

export interface AircraftSpecsDetail {
  seatingDetail: string;
  lavatoryDetail: string;
  galleyDetail: string;
  luggageDetail: string;
  berthingBeds: string;
  wifiConnectivity: string;
  cabinAltitude: string;
}

export interface Aircraft {
  id: string;
  name: string;
  manufacturer: string;
  category:
    | "piston"
    | "turboprop"
    | "entry-level-jet"
    | "super-light-jet"
    | "midsize-jet"
    | "super-midsize-jet"
    | "heavy-jet"
    | "ultra-long-range"
    | "vip-airliner"
    | "light"
    | "midsize"
    | "super-midsize"
    | "large";
  categoryLabel: string;
  tagline: string;
  description: string;
  passengers: number;
  passengersLabel: string;
  range: number; // nautical miles
  rangeLabel: string;
  cabinHeight: string;
  cabinWidth: string;
  baggageVolume: string;
  cruiseSpeed: string;
  engines: string;
  yearIntroduced: number;
  typicalAircraft?: string[];
  // Pricing (illustrative USD $)
  pricePerHour: number;
  illustrativeTrip: {
    route: string;
    price: number;
    duration: string;
  };
  // Images
  imageExterior: string;
  imageInterior: string;
  imageGallery: string[];
  multiAnglePhotos?: AircraftPhoto[];
  specsDetail?: AircraftSpecsDetail;
  // Features
  amenities: string[];
  highlights: string[];
  // Journey type recommendation
  idealFor: string;
  travelType: string;
}

/* ─────────────────────────────────────────────────────────────
   PRIMARY CATEGORIES DATA (Strict Booking by Jet Category / Size)
   ───────────────────────────────────────────────────────────── */
export const jetCategoriesData: Aircraft[] = [
  {
    id: "turboprop",
    name: "Turboprop",
    manufacturer: "Pilatus / Beechcraft / Daher",
    category: "turboprop",
    categoryLabel: "Turboprop",
    tagline: "Short-field capability and cost-efficient regional travel.",
    description:
      "Turboprops deliver the ideal balance of efficiency, runway agility, and executive comfort. Capable of landing on shorter airstrips and remote island runways that larger jets cannot reach, with pressurized cabins and club executive seating.",
    passengers: 8,
    passengersLabel: "6–8 guests",
    range: 1800,
    rangeLabel: "1,800 nm",
    cabinHeight: "1.47 m",
    cabinWidth: "1.52 m",
    baggageVolume: "40 cu ft",
    cruiseSpeed: "330 ktas",
    engines: "Pratt & Whitney PT6A Turboprop",
    yearIntroduced: 2020,
    typicalAircraft: ["Pilatus PC-12 NGX", "Beechcraft King Air 350i", "Daher TBM 960"],
    pricePerHour: 2400,
    illustrativeTrip: {
      route: "Geneva → Nice",
      price: 8500,
      duration: "1h 05m",
    },
    imageExterior: "/images/fleet/turboprop/exterior.jpg",
    imageInterior: "/images/fleet/turboprop/interior.jpg",
    imageGallery: [
      "/images/fleet/turboprop/exterior.jpg",
      "/images/fleet/turboprop/interior.jpg",
      "/images/fleet/turboprop/gallery-1.jpg",
      "/images/fleet/turboprop/gallery-2.jpg",
      "/images/fleet/turboprop/gallery-3.jpg",
    ],
    multiAnglePhotos: [
      {
        url: "/images/fleet/turboprop/exterior.jpg",
        label: "3/4 Ramp Angle Exterior",
        description: "Distinctive ramp stance with high-lift wing profile and short-field gear",
      },
      {
        url: "/images/fleet/turboprop/interior.jpg",
        label: "Executive Cabin & Seating",
        description: "Supple hand-stitched leather club armchairs and wood veneer cabinetry",
      },
      {
        url: "/images/fleet/turboprop/gallery-1.jpg",
        label: "Club Conference Layout",
        description: "Facing club seats with dual fold-out executive worktables",
      },
      {
        url: "/images/fleet/turboprop/gallery-2.jpg",
        label: "Airborne Flight Profile",
        description: "Fuel-efficient high cruise above regional weather",
      },
      {
        url: "/images/fleet/turboprop/gallery-3.jpg",
        label: "Enclosed Lavatory & Refreshments",
        description: "Private aft lavatory with privacy door and forward beverage station",
      },
    ],
    specsDetail: {
      seatingDetail: "Club 4 executive layout + 2 forward-facing leather seats with 360° swivel capability and dual fold-out tables",
      lavatoryDetail: "Private enclosed flushing aft lavatory with solid pocket privacy doors and vanity mirror",
      galleyDetail: "Forward executive refreshment center with chilled beverage compartment, dry artisan snacks, and coffee thermos",
      luggageDetail: "40 cu ft pressurized internal/external baggage compartment, accessible inflight, accommodates 5-6 standard suitcases",
      berthingBeds: "Individual ergonomic seats with deep recline comfort",
      wifiConnectivity: "High-speed 4G air-to-ground connectivity with 110V AC and USB power at every seat",
      cabinAltitude: "Pressurized executive cabin maintaining sea-level pressure up to 15,000 ft",
    },
    amenities: [
      "Pressurized executive cabin",
      "Club seating configuration",
      "Forward refreshment center",
      "Short runway & island access",
      "Enclosed lavatory",
    ],
    highlights: [
      "Access to 3x more regional airfields",
      "Outstanding fuel economy",
      "Executive comfort at entry charter pricing",
    ],
    idealFor: "Regional hops, remote luxury retreats, alpine airfields",
    travelType: "Regional & Island Access",
  },
  {
    id: "piston",
    name: "Piston Aircraft",
    manufacturer: "Cirrus / Piper / Beechcraft",
    category: "piston",
    categoryLabel: "Piston Aircraft",
    tagline: "Rapid personal transit for quick point-to-point missions.",
    description:
      "Modern executive piston twins and high-performance singles offer fast, discreet, and highly economical point-to-point regional transport. Perfect for small traveling parties and regional city-center hops.",
    passengers: 4,
    passengersLabel: "3–4 guests",
    range: 1100,
    rangeLabel: "1,100 nm",
    cabinHeight: "1.25 m",
    cabinWidth: "1.24 m",
    baggageVolume: "26 cu ft",
    cruiseSpeed: "215 ktas",
    engines: "Twin Continental / Lycoming IO-550",
    yearIntroduced: 2021,
    typicalAircraft: ["Cirrus SR22T", "Piper M600", "Beechcraft Baron G58"],
    pricePerHour: 1600,
    illustrativeTrip: {
      route: "London → Manchester",
      price: 5200,
      duration: "55m",
    },
    imageExterior: "/images/fleet/piston/exterior.jpg",
    imageInterior: "/images/fleet/piston/interior.jpg",
    imageGallery: [
      "/images/fleet/piston/exterior.jpg",
      "/images/fleet/piston/interior.jpg",
      "/images/fleet/piston/gallery-1.jpg",
      "/images/fleet/piston/gallery-2.jpg",
      "/images/fleet/piston/gallery-3.jpg",
    ],
    multiAnglePhotos: [
      {
        url: "/images/fleet/piston/exterior.jpg",
        label: "3/4 Ramp Angle Exterior",
        description: "Aerodynamic composite airframe with modern safety features",
      },
      {
        url: "/images/fleet/piston/interior.jpg",
        label: "Executive Cabin Seating",
        description: "Premium automotive-style leather seats with active noise canceling",
      },
      {
        url: "/images/fleet/piston/gallery-1.jpg",
        label: "Cockpit & Avionics View",
        description: "Integrated glass cockpit with dual flight management systems",
      },
      {
        url: "/images/fleet/piston/gallery-2.jpg",
        label: "Airborne Cruise Profile",
        description: "Nimble point-to-point transit bypassing congested airline hubs",
      },
      {
        url: "/images/fleet/piston/gallery-3.jpg",
        label: "Airstrips & Island Landing",
        description: "Direct landing capability on short grass or paved regional airstrips",
      },
    ],
    specsDetail: {
      seatingDetail: "Luxury leather bucket seating for 3-4 passengers with center console armrests and headset jacks",
      lavatoryDetail: "No lavatory on board (mission profile designed for fast direct flights under 90 minutes)",
      galleyDetail: "Compact in-cabin chilled beverage and snack amenity console",
      luggageDetail: "26 cu ft exterior aft baggage locker, accommodates 3-4 soft duffel bags and personal carry-ons",
      berthingBeds: "N/A — rapid regional transit",
      wifiConnectivity: "Bluetooth device audio pairing and digital flight tracker",
      cabinAltitude: "High-performance naturally aspirated air conditioning system",
    },
    amenities: [
      "Leather executive seating",
      "Air-conditioned cabin",
      "Active noise-canceling headsets",
      "Direct airfield ramp access",
    ],
    highlights: [
      "Lowest hourly charter rate",
      "Rapid same-day dispatch",
      "Access to grass and paved short runways",
    ],
    idealFor: "Day business meetings, regional transfers, quick weekend trips",
    travelType: "Short-Haul Direct",
  },
  {
    id: "entry-level-jet",
    name: "Entry Level Jets",
    manufacturer: "Cessna / Embraer / HondaJet",
    category: "entry-level-jet",
    categoryLabel: "Entry Level Jet",
    tagline: "Compact jet speed and private jet comfort for small parties.",
    description:
      "Also known as Very Light Jets (VLJs), Entry Level Jets combine pure turbofan speed with private cabin discretion. Ideal for 4 passengers traveling comfortably on journeys up to 2.5 hours.",
    passengers: 5,
    passengersLabel: "4–5 guests",
    range: 1350,
    rangeLabel: "1,350 nm",
    cabinHeight: "1.42 m",
    cabinWidth: "1.45 m",
    baggageVolume: "45 cu ft",
    cruiseSpeed: "405 ktas",
    engines: "Pratt & Whitney PW615F (×2)",
    yearIntroduced: 2019,
    typicalAircraft: ["Cessna Citation Mustang", "Embraer Phenom 100EV", "HondaJet Elite II"],
    pricePerHour: 3200,
    illustrativeTrip: {
      route: "London → Paris",
      price: 11500,
      duration: "1h 10m",
    },
    imageExterior: "/images/fleet/citation-cj3-plus/exterior.jpg",
    imageInterior: "/images/fleet/citation-cj3-plus/interior.jpg",
    imageGallery: [
      "/images/fleet/citation-cj3-plus/gallery-1.jpg",
      "/images/fleet/citation-cj3-plus/gallery-2.jpg",
      "/images/fleet/citation-cj3-plus/gallery-3.jpg",
    ],
    multiAnglePhotos: [
      {
        url: "/images/fleet/citation-cj3-plus/exterior.jpg",
        label: "3/4 Ramp Angle Exterior",
        description: "Sleek swept-wing silhouette with dual high-bypass turbofan engines",
      },
      {
        url: "/images/fleet/citation-cj3-plus/interior.jpg",
        label: "Executive Club Interior",
        description: "Club 4 configuration with premium leather and ambient LED lighting",
      },
      {
        url: "/images/fleet/citation-cj3-plus/gallery-1.jpg",
        label: "Workstation & Fold-Out Tables",
        description: "Fine wood veneer tables for inflight laptop work and catering",
      },
      {
        url: "/images/fleet/citation-cj3-plus/gallery-2.jpg",
        label: "Airborne Flight Profile",
        description: "Cruising smoothly at FL410 high altitude above airline traffic",
      },
      {
        url: "/images/fleet/citation-cj3-plus/gallery-3.jpg",
        label: "Private Lavatory & Storage",
        description: "Enclosed aft toilet with privacy curtain/door and coat storage",
      },
    ],
    specsDetail: {
      seatingDetail: "Club 4 leather seating configuration with fold-out executive writing tables and individual climate control",
      lavatoryDetail: "Enclosed private aft lavatory with flushing toilet and solid sliding privacy pocket door",
      galleyDetail: "Forward mini-bar refreshment center with hot coffee thermos, chilled water, and premium snacks",
      luggageDetail: "45 cu ft dual nose and tail baggage compartments, holds 4-5 medium suitcases plus ski equipment",
      berthingBeds: "Deep recline leather seats for daytime resting",
      wifiConnectivity: "Gogo AVANCE L3 in-flight Wi-Fi for messaging, email, and live flight tracking",
      cabinAltitude: "FL410 cruise ceiling with comfortable 8,000 ft equivalent cabin pressure",
    },
    amenities: [
      "Club 4 leather seating",
      "In-cabin beverage and snack storage",
      "Emergency chemical or private lavatory",
      "Dual turbofan high altitude cruising (FL410)",
    ],
    highlights: [
      "Pure jet cruising speed",
      "Access to executive secondary airports",
      "Economical jet charter cost",
    ],
    idealFor: "Short European flights, fast executive getaways, couple travel",
    travelType: "Regional Jet",
  },
  {
    id: "super-light-jet",
    name: "Super Light Jets",
    manufacturer: "Embraer / Cessna / Bombardier",
    category: "super-light-jet",
    categoryLabel: "Super Light Jet",
    tagline: "The gold standard for regional flights: speed, range, and flat-floor comfort.",
    description:
      "Super Light Jets offer substantial baggage volume, stand-up head room, private lavatories, and seating for up to 8 guests. They cruise fast at 450+ knots with nonstop range across continental Europe or regional North America.",
    passengers: 8,
    passengersLabel: "7–8 guests",
    range: 2050,
    rangeLabel: "2,050 nm",
    cabinHeight: "1.50 m",
    cabinWidth: "1.55 m",
    baggageVolume: "84 cu ft",
    cruiseSpeed: "464 ktas",
    engines: "Pratt & Whitney / Williams Turbofans (×2)",
    yearIntroduced: 2021,
    typicalAircraft: ["Embraer Phenom 300E", "Cessna Citation CJ4 Gen2", "Learjet 75 Liberty"],
    pricePerHour: 4200,
    illustrativeTrip: {
      route: "London → Nice",
      price: 15800,
      duration: "1h 55m",
    },
    imageExterior: "/images/fleet/phenom-300e/exterior.jpg",
    imageInterior: "/images/fleet/phenom-300e/interior.jpg",
    imageGallery: [
      "/images/fleet/phenom-300e/gallery-1.jpg",
      "/images/fleet/phenom-300e/gallery-2.jpg",
      "/images/fleet/phenom-300e/gallery-3.jpg",
    ],
    multiAnglePhotos: [
      {
        url: "/images/fleet/phenom-300e/exterior.jpg",
        label: "3/4 Ramp Angle Exterior",
        description: "Award-winning clean-sheet design with T-tail and swept winglets",
      },
      {
        url: "/images/fleet/phenom-300e/interior.jpg",
        label: "Cabin Interior & Flat Floor",
        description: "Oval Lite cabin cross-section providing expansive head and shoulder room",
      },
      {
        url: "/images/fleet/phenom-300e/gallery-1.jpg",
        label: "Club 4 Executive Arrangement",
        description: "Fully articulating leather armchairs with swivel and tracking",
      },
      {
        url: "/images/fleet/phenom-300e/gallery-2.jpg",
        label: "Airborne Cruise Profile",
        description: "High-speed cruise at Mach 0.80 across Europe and North America",
      },
      {
        url: "/images/fleet/phenom-300e/gallery-3.jpg",
        label: "Enclosed Lavatory & Vanity",
        description: "Private aft flushing lavatory with porcelain sink, running water, lighted vanity mirror, and window",
      },
    ],
    specsDetail: {
      seatingDetail: "7-8 passenger executive layout with double club 4 or club 4 plus 2-place divan and belted lavatory seat",
      lavatoryDetail: "Fully enclosed aft private flushing lavatory with porcelain sink, running water, lighted vanity mirror, and window",
      galleyDetail: "Full refreshment center with dual ice drawers, Nespresso machine, wine storage, and catering prep",
      luggageDetail: "84 cu ft best-in-class exterior heated baggage hold, accommodates 8 large suitcases, golf bags, and winter gear",
      berthingBeds: "Full tracking and swivel seats reclinable to near lie-flat for relaxed sleep",
      wifiConnectivity: "Gogo AVANCE L5 / SwiftBroadband high-speed internet with audio/video streaming",
      cabinAltitude: "Best-in-class 6,600 ft cabin altitude at 45,000 ft",
    },
    amenities: [
      "Club seating with executive fold-out tables",
      "High-speed onboard connectivity",
      "Full enclosed private lavatory",
      "Dedicated refreshment galleys",
      "Class-leading exterior baggage capacity",
    ],
    highlights: [
      "Most chartered private jet category worldwide",
      "Coast-to-coast or pan-European nonstop",
      "Generous luggage capacity for golf & ski gear",
    ],
    idealFor: "Family holidays, executive leadership teams, golf trips",
    travelType: "Continental Travel",
  },
  {
    id: "midsize-jet",
    name: "Mid-Size Jets",
    manufacturer: "Cessna / Hawker / Embraer",
    category: "midsize-jet",
    categoryLabel: "Mid-Size Jet",
    tagline: "Stand-up cabin height, generous range, and effortless luxury.",
    description:
      "Mid-Size Jets introduce true stand-up cabin comfort, fully enclosed washrooms, dedicated service galleys, and comfortable seating for up to 9 passengers. Built for cross-country and multi-country nonstop flights.",
    passengers: 9,
    passengersLabel: "8–9 guests",
    range: 3100,
    rangeLabel: "3,100 nm",
    cabinHeight: "1.75 m",
    cabinWidth: "1.75 m",
    baggageVolume: "90 cu ft",
    cruiseSpeed: "450 ktas",
    engines: "Honeywell / Pratt & Whitney (×2)",
    yearIntroduced: 2018,
    typicalAircraft: ["Cessna Citation XLS+", "Hawker 900XP", "Embraer Praetor 500"],
    pricePerHour: 5400,
    illustrativeTrip: {
      route: "London → Milan",
      price: 21000,
      duration: "2h 00m",
    },
    imageExterior: "/images/fleet/learjet-75-liberty/exterior.jpg",
    imageInterior: "/images/fleet/learjet-75-liberty/interior.jpg",
    imageGallery: [
      "/images/fleet/learjet-75-liberty/gallery-1.jpg",
      "/images/fleet/learjet-75-liberty/gallery-2.jpg",
      "/images/fleet/learjet-75-liberty/gallery-3.jpg",
    ],
    multiAnglePhotos: [
      {
        url: "/images/fleet/learjet-75-liberty/exterior.jpg",
        label: "3/4 Ramp Angle Exterior",
        description: "Powerful ramp presence with sleek fuselage and transcontinental range",
      },
      {
        url: "/images/fleet/learjet-75-liberty/interior.jpg",
        label: "Stand-Up Executive Cabin",
        description: "Spacious 5ft 9in stand-up aisle with hand-stitched leather upholstery",
      },
      {
        url: "/images/fleet/learjet-75-liberty/gallery-1.jpg",
        label: "Executive Seating & Dining",
        description: "Dual club 4 seating zones with oversized fold-out conference tables",
      },
      {
        url: "/images/fleet/learjet-75-liberty/gallery-2.jpg",
        label: "Airborne Flight Profile",
        description: "Fast Mach 0.82 transcontinental cruise above commercial airline corridors",
      },
      {
        url: "/images/fleet/learjet-75-liberty/gallery-3.jpg",
        label: "Enclosed Lavatory & Vanity Suite",
        description: "Private aft lavatory with solid pocket doors, illuminated vanity, and wardrobe",
      },
    ],
    specsDetail: {
      seatingDetail: "Stand-up 8-9 passenger cabin featuring club 4 executive seating, two forward facing chairs, and 2-place side divan",
      lavatoryDetail: "Enclosed private aft lavatory with solid sliding pocket door, flushing toilet, vanity counter, and sink",
      galleyDetail: "Full galley equipped with microwave, warming oven, crystal glassware storage, and espresso maker",
      luggageDetail: "90 cu ft exterior baggage bay with interior in-flight access coat closet, holds 8-9 full size bags",
      berthingBeds: "Berthing divan and club seats convert into 2-3 comfortable sleeping berths",
      wifiConnectivity: "High-speed satellite connectivity, international VoIP calling, and individual USB-C fast charging",
      cabinAltitude: "Low cabin altitude pressure ensuring refreshed arrival",
    },
    amenities: [
      "Stand-up cabin comfort",
      "Full galley with hot and cold catering prep",
      "Enclosed aft lavatory with vanity",
      "High-speed Wi-Fi & satellite phone",
      "Adjustable ergonomic captain's chairs",
    ],
    highlights: [
      "Outstanding cabin comfort-to-cost ratio",
      "Multi-country nonstop reach",
      "Ample passenger and baggage capacity",
    ],
    idealFor: "Corporate roadshows, luxury retreats, Mediterranean holidays",
    travelType: "Cross-Continental",
  },
  {
    id: "super-midsize-jet",
    name: "Super Mid-Size Jets",
    manufacturer: "Bombardier / Embraer / Cessna",
    category: "super-midsize-jet",
    categoryLabel: "Super Mid-Size Jet",
    tagline: "Coast-to-coast performance with wide-body elegance.",
    description:
      "Super Mid-Size Jets feature expansive stand-up cabins, full gourmet galleys, sleeping berth arrangements, and transcontinental range up to 4,000 nautical miles. The ultimate blend of long-range performance and executive hospitality.",
    passengers: 10,
    passengersLabel: "9–10 guests",
    range: 3800,
    rangeLabel: "3,800 nm",
    cabinHeight: "1.83 m",
    cabinWidth: "2.19 m",
    baggageVolume: "106 cu ft",
    cruiseSpeed: "470 ktas",
    engines: "Honeywell HTF7350 / HTF7500E (×2)",
    yearIntroduced: 2020,
    typicalAircraft: ["Bombardier Challenger 3500", "Embraer Praetor 600", "Citation Longitude"],
    pricePerHour: 6800,
    illustrativeTrip: {
      route: "London → Dubai",
      price: 28500,
      duration: "6h 30m",
    },
    imageExterior: "/images/fleet/praetor-600/exterior.jpg",
    imageInterior: "/images/fleet/praetor-600/interior.jpg",
    imageGallery: [
      "/images/fleet/praetor-600/gallery-1.jpg",
      "/images/fleet/praetor-600/gallery-2.jpg",
      "/images/fleet/praetor-600/gallery-3.jpg",
    ],
    multiAnglePhotos: [
      {
        url: "/images/fleet/praetor-600/exterior.jpg",
        label: "3/4 Ramp Angle Exterior",
        description: "Imposing ramp presence with swept winglets and intercontinental capability",
      },
      {
        url: "/images/fleet/praetor-600/interior.jpg",
        label: "6ft Flat-Floor Cabin",
        description: "Six-foot stand-up flat floor cabin with ultra-quiet acoustic engineering",
      },
      {
        url: "/images/fleet/praetor-600/gallery-1.jpg",
        label: "Double Club Seating & Berthing",
        description: "Full lie-flat berthable seating for transatlantic overnight sleep",
      },
      {
        url: "/images/fleet/praetor-600/gallery-2.jpg",
        label: "Airborne Cruise Profile",
        description: "Transatlantic nonstop range from London to New York or Dubai",
      },
      {
        url: "/images/fleet/praetor-600/gallery-3.jpg",
        label: "Enclosed Lavatory & Gourmet Galley",
        description: "Aft vacuum lavatory with vanity wardrobe and forward gourmet kitchen",
      },
    ],
    specsDetail: {
      seatingDetail: "Spacious 9-10 passenger stand-up cabin (6ft tall) with double club seating and 3-place berthing divan",
      lavatoryDetail: "Spacious enclosed private aft lavatory with lighted vanity, warm water faucet, wardrobe closet, and vacuum toilet",
      galleyDetail: "Gourmet wet galley with convection oven, microwave, espresso bar, refrigerated wine chiller, and crystal glassware",
      luggageDetail: "106 cu ft fully heated and pressurized baggage bay accessible throughout the flight",
      berthingBeds: "Divan and facing club chairs convert into 4 lie-flat beds with custom memory foam overlays",
      wifiConnectivity: "Ka-Band ultra-fast global satellite Wi-Fi with streaming video, 4K HD cabin monitors",
      cabinAltitude: "5,800 ft cabin altitude at FL450 with HEPA hospital-grade air filtration",
    },
    amenities: [
      "6-foot stand-up flat floor cabin",
      "Full galley with microwave, oven & espresso bar",
      "Ka-band ultra-fast satellite Wi-Fi",
      "Lie-flat berthing seats",
      "In-flight accessible baggage bay",
    ],
    highlights: [
      "Transatlantic & transcontinental nonstop capability",
      "Whisper-quiet acoustic engineering",
      "Flight attendant service on request",
    ],
    idealFor: "Transatlantic travel, luxury group charters, extended vacations",
    travelType: "Transcontinental & Transatlantic",
  },
  {
    id: "heavy-jet",
    name: "Heavy Jets",
    manufacturer: "Bombardier / Dassault / Gulfstream",
    category: "heavy-jet",
    categoryLabel: "Heavy Jet",
    tagline: "Multi-zone cabins, flight attendant service, and grand dining.",
    description:
      "Heavy Jets deliver first-class residential space in the sky with distinct living zones, dedicated dining conference tables, flight attendants, and lie-flat beds. Engineered for long-haul intercontinental routes.",
    passengers: 14,
    passengersLabel: "10–14 guests",
    range: 4800,
    rangeLabel: "4,800 nm",
    cabinHeight: "1.88 m",
    cabinWidth: "2.41 m",
    baggageVolume: "140 cu ft",
    cruiseSpeed: "488 ktas",
    engines: "GE CF34 / Rolls-Royce BR710 (×2)",
    yearIntroduced: 2020,
    typicalAircraft: ["Bombardier Challenger 650", "Dassault Falcon 2000LXS", "Gulfstream G500"],
    pricePerHour: 9200,
    illustrativeTrip: {
      route: "New York → London",
      price: 39000,
      duration: "6h 45m",
    },
    imageExterior: "/images/fleet/challenger-350/exterior.jpg",
    imageInterior: "/images/fleet/challenger-350/interior.jpg",
    imageGallery: [
      "/images/fleet/challenger-350/gallery-1.jpg",
      "/images/fleet/challenger-350/gallery-2.jpg",
      "/images/fleet/challenger-350/gallery-3.jpg",
    ],
    multiAnglePhotos: [
      {
        url: "/images/fleet/challenger-350/exterior.jpg",
        label: "3/4 Ramp Angle Exterior",
        description: "Wide-body heavy jet ramp presence with transcontinental range",
      },
      {
        url: "/images/fleet/challenger-350/interior.jpg",
        label: "Multi-Zone Luxury Cabin",
        description: "Two distinct living zones with dedicated flight attendant service",
      },
      {
        url: "/images/fleet/challenger-350/gallery-1.jpg",
        label: "Executive Boardroom Table",
        description: "Four-place conference dining group with large executive table",
      },
      {
        url: "/images/fleet/challenger-350/gallery-2.jpg",
        label: "Airborne Long-Haul Cruise",
        description: "Nonstop intercontinental flights connecting New York to London",
      },
      {
        url: "/images/fleet/challenger-350/gallery-3.jpg",
        label: "Master Lavatory & Full Galley",
        description: "Spacious aft lavatory suite with vanity, large closet, and chef galley",
      },
    ],
    specsDetail: {
      seatingDetail: "10-14 passenger multi-zone cabin: forward 4-seat conference club, mid-cabin 4-place dining/conference table, and aft 3-place berthing divan",
      lavatoryDetail: "Forward crew lavatory + expansive private aft executive lavatory with full vanity, luxury amenities, and wardrobe",
      galleyDetail: "Full culinary gourmet galley with convection oven, microwave, refrigerator, Nespresso machine, and flight attendant station",
      luggageDetail: "140 cu ft internal/external baggage compartment, accessible inflight, accommodates 12-15 full size suitcases",
      berthingBeds: "Accommodates up to 6 sleeping guests with full lie-flat berthing divans and berthable club pairs",
      wifiConnectivity: "Dual-band global Ka/Ku satellite Wi-Fi with Apple AirPlay, Bluetooth audio, and HDMI connectivity",
      cabinAltitude: "4,800 ft cabin altitude pressure at 41,000 ft",
    },
    amenities: [
      "Dedicated cabin flight attendant",
      "Two distinct cabin living zones",
      "Full culinary galley with convection oven",
      "Executive boardroom dining table",
      "Multiple lie-flat berthing beds",
    ],
    highlights: [
      "Intercontinental nonstop range",
      "Full white-glove cabin service",
      "Luxurious multi-zone privacy",
    ],
    idealFor: "Intercontinental missions, high-profile delegations, multi-generational families",
    travelType: "Intercontinental",
  },
  {
    id: "ultra-long-range",
    name: "Ultra-Long-Range Jets",
    manufacturer: "Gulfstream / Bombardier / Dassault",
    category: "ultra-long-range",
    categoryLabel: "Ultra-Long-Range Jet",
    tagline: "Global reach without compromise. Four living spaces, master suite.",
    description:
      "The pinnacle of private aviation engineering. With ranges surpassing 7,500 nautical miles, Ultra-Long-Range flagships connect any two global capitals nonstop. Featuring up to four living spaces, private stateroom, and dedicated crew rest facilities.",
    passengers: 19,
    passengersLabel: "14–19 guests",
    range: 7700,
    rangeLabel: "7,700 nm",
    cabinHeight: "1.91 m",
    cabinWidth: "2.44 m",
    baggageVolume: "195 cu ft",
    cruiseSpeed: "516 ktas",
    engines: "Rolls-Royce Pearl / GE Passport (×2)",
    yearIntroduced: 2022,
    typicalAircraft: ["Gulfstream G650ER", "Bombardier Global 7500", "Dassault Falcon 8X"],
    pricePerHour: 13500,
    illustrativeTrip: {
      route: "London → Los Angeles",
      price: 58000,
      duration: "10h 30m",
    },
    imageExterior: "/images/fleet/global-7500/exterior.jpg",
    imageInterior: "/images/fleet/global-7500/interior.jpg",
    imageGallery: [
      "/images/fleet/global-7500/gallery-1.jpg",
      "/images/fleet/global-7500/gallery-2.jpg",
      "/images/fleet/global-7500/gallery-3.jpg",
    ],
    multiAnglePhotos: [
      {
        url: "/images/fleet/global-7500/exterior.jpg",
        label: "3/4 Ramp Angle Exterior",
        description: "Flagship global ramp presence with four living spaces and transpacific range",
      },
      {
        url: "/images/fleet/global-7500/interior.jpg",
        label: "Master Suite & Living Room",
        description: "Private stateroom with double bed, entertainment lounge, and club salon",
      },
      {
        url: "/images/fleet/global-7500/gallery-1.jpg",
        label: "Executive Conference Suite",
        description: "Six-place dining suite for multi-course meals and boardroom meetings",
      },
      {
        url: "/images/fleet/global-7500/gallery-2.jpg",
        label: "High-Altitude Flagship Cruise",
        description: "Mach 0.925 cruise connecting London to Los Angeles or Tokyo nonstop",
      },
      {
        url: "/images/fleet/global-7500/gallery-3.jpg",
        label: "En-Suite Shower & Dual Restrooms",
        description: "Lavish master en-suite with granite vanity, optional stand-up shower, and crew lavatory",
      },
    ],
    specsDetail: {
      seatingDetail: "14-19 passenger 4-zone flagship cabin: Club lounge, 6-place dining conference suite, private master stateroom with double bed, and crew rest area",
      lavatoryDetail: "Dual private lavatories including forward crew lavatory and lavish aft master en-suite with granite vanity and available private shower",
      galleyDetail: "Commercial-grade gourmet forward galley with dual convection ovens, microwave, chillers, wine cellars, and dedicated cabin attendant work area",
      luggageDetail: "195 cu ft pressurized and walk-in accessible baggage hold holding up to 20 full size cases plus wardrobe racks",
      berthingBeds: "Sleeps up to 8 guests in true beds including a dedicated permanent master stateroom double bed",
      wifiConnectivity: "Global ultra-high-speed Ka-band satellite broadband with unlimited 4K streaming and private conferencing",
      cabinAltitude: "Ultra-low cabin altitude of 4,000 ft at FL450 with 100% fresh air circulation every 90 seconds",
    },
    amenities: [
      "Four separate cabin living zones",
      "Private master bedroom with double bed",
      "Dedicated crew rest quarters for 14h+ flights",
      "Master en-suite lavatory with shower option",
      "Global Ka-band connectivity & 4K entertainment",
    ],
    highlights: [
      "Mach 0.925 cruise speed",
      "Longest nonstop passenger flights in the world",
      "Lowest cabin altitude pressure for effortless arrival",
    ],
    idealFor: "Global transpacific/transatlantic voyages, heads of state, world tours",
    travelType: "Global Flagship",
  },
  {
    id: "vip-airliner",
    name: "VIP Airliners",
    manufacturer: "Airbus / Boeing / Embraer",
    category: "vip-airliner",
    categoryLabel: "VIP Airliner",
    tagline: "Unrivaled space. Flying penthouses for royal families, sports teams and large delegations.",
    description:
      "Corporate bizliners converted from commercial airliner airframes (Airbus ACJ and Boeing BBJ). Unmatched square footage offering private conference boardrooms, master master-bedroom suites, lounge living rooms, and seating for 20 to 50 guests in complete splendor.",
    passengers: 30,
    passengersLabel: "19–30+ guests",
    range: 6500,
    rangeLabel: "6,500 nm",
    cabinHeight: "2.18 m",
    cabinWidth: "3.70 m",
    baggageVolume: "420 cu ft",
    cruiseSpeed: "475 ktas",
    engines: "CFM LEAP-1A / Pratt & Whitney PW1100G (×2)",
    yearIntroduced: 2021,
    typicalAircraft: ["Airbus ACJ319neo", "Boeing BBJ 737-800", "Embraer Lineage 1000E"],
    pricePerHour: 19500,
    illustrativeTrip: {
      route: "London → Singapore",
      price: 95000,
      duration: "12h 45m",
    },
    imageExterior: "/images/fleet/gulfstream-g650er/exterior.jpg",
    imageInterior: "/images/fleet/gulfstream-g650er/interior.jpg",
    imageGallery: [
      "/images/fleet/gulfstream-g650er/gallery-1.jpg",
      "/images/fleet/gulfstream-g650er/gallery-2.jpg",
      "/images/fleet/gulfstream-g650er/gallery-3.jpg",
    ],
    multiAnglePhotos: [
      {
        url: "/images/fleet/gulfstream-g650er/exterior.jpg",
        label: "3/4 Ramp Angle Exterior",
        description: "Commercial bizliner airframe delivering unmatched ramp scale and prestige",
      },
      {
        url: "/images/fleet/gulfstream-g650er/interior.jpg",
        label: "Grand Penthouse Salon",
        description: "Expansive residential living room with residential sofas and dining for 12",
      },
      {
        url: "/images/fleet/gulfstream-g650er/gallery-1.jpg",
        label: "Executive Boardroom Suite",
        description: "Complete airborne boardroom with high-definition video conferencing",
      },
      {
        url: "/images/fleet/gulfstream-g650er/gallery-2.jpg",
        label: "Intercontinental VIP Flight",
        description: "Worldwide nonstop range for heads of state and large delegations",
      },
      {
        url: "/images/fleet/gulfstream-g650er/gallery-3.jpg",
        label: "Master Bedroom & Spa Bath",
        description: "Presidential bedroom with queen bed, en-suite rain shower, and multiple guest restrooms",
      },
    ],
    specsDetail: {
      seatingDetail: "20-50 passenger VIP layout: Private master bedroom with king bed, executive boardroom with 8 conference seats, forward lounge with plush sofas",
      lavatoryDetail: "Multiple private lavatories, including master stateroom en-suite with stand-up rain shower, marble sink, and guest restrooms",
      galleyDetail: "Full restaurant-grade commercial galley capable of preparing multi-course fine dining for 30+ guests simultaneously",
      luggageDetail: "350+ cu ft lower cargo hold accommodating 50+ suitcases, golf sets, and outsized luxury cargo",
      berthingBeds: "Private master bedroom with master double bed plus 10+ lie-flat berthing sleeper suites",
      wifiConnectivity: "Redundant dual-satellite Ku/Ka system with uninterrupted worldwide coverage",
      cabinAltitude: "Optimized low-altitude pressurized cabin atmosphere",
    },
    amenities: [
      "Presidential master stateroom with queen bed",
      "Executive conference dining room for 12",
      "Multiple full luxury bathrooms with walk-in shower",
      "Commercial-grade full galley with multiple chefs",
      "Massive luggage hold for hundreds of bags",
    ],
    highlights: [
      "Over 3x the interior floor space of traditional private jets",
      "Ideal for delegations, sports teams & large VIP families",
      "Nonstop intercontinental flights with zero compromise",
    ],
    idealFor: "Royal delegations, professional sports franchises, global corporate summits",
    travelType: "VIP Airliner & Delegation",
  },
];

/* ─────────────────────────────────────────────────────────────
   AIRCRAFT COLLECTION (Backwards compatibility & detailed models)
   ───────────────────────────────────────────────────────────── */
export const aircraftModelsData: Aircraft[] = [
  {
    id: "citation-cj3-plus",
    name: "Citation CJ3+",
    manufacturer: "Cessna",
    category: "entry-level-jet",
    categoryLabel: "Entry Level Jet",
    tagline: "Agile, efficient and ready for your next regional journey.",
    description:
      "The Citation CJ3+ combines impressive range with exceptional efficiency. Perfect for regional European hops, it delivers a quiet cabin, club seating, and all the essentials for a productive flight.",
    passengers: 6,
    passengersLabel: "6–7 guests",
    range: 2040,
    rangeLabel: "2,040 nm",
    cabinHeight: "1.45 m",
    cabinWidth: "1.48 m",
    baggageVolume: "59 cu ft",
    cruiseSpeed: "416 ktas",
    engines: "Williams FJ44-3B (×2)",
    yearIntroduced: 2014,
    pricePerHour: 3200,
    illustrativeTrip: {
      route: "London → Paris",
      price: 11500,
      duration: "1h 15m",
    },
    imageExterior: "/images/fleet/citation-cj3-plus/exterior.jpg",
    imageInterior: "/images/fleet/citation-cj3-plus/interior.jpg",
    imageGallery: [
      "/images/fleet/citation-cj3-plus/gallery-1.jpg",
      "/images/fleet/citation-cj3-plus/gallery-2.jpg",
      "/images/fleet/citation-cj3-plus/gallery-3.jpg",
    ],
    amenities: [
      "Club seating for 6",
      "Refreshment centre",
      "Baggage compartment",
      "Digital avionics",
      "Quiet cabin",
    ],
    highlights: [
      "Lowest operating cost in class",
      "Access to smaller regional airports",
      "2-hour pre-flight preparation",
    ],
    idealFor: "Short European hops, business meetings",
    travelType: "Regional travel",
  },
  {
    id: "phenom-300e",
    name: "Phenom 300E",
    manufacturer: "Embraer",
    category: "super-light-jet",
    categoryLabel: "Super Light Jet",
    tagline: "The world's most delivered light jet, refined.",
    description:
      "The best-selling light jet in the world for a reason. The Phenom 300E offers a wide, flat-floor cabin, exceptional range for its class, and the kind of quiet that lets you arrive refreshed.",
    passengers: 8,
    passengersLabel: "6–8 guests",
    range: 2010,
    rangeLabel: "2,010 nm",
    cabinHeight: "1.50 m",
    cabinWidth: "1.55 m",
    baggageVolume: "84 cu ft",
    cruiseSpeed: "464 ktas",
    engines: "Pratt & Whitney PW535E1 (×2)",
    yearIntroduced: 2020,
    pricePerHour: 4200,
    illustrativeTrip: {
      route: "London → Nice",
      price: 15800,
      duration: "1h 55m",
    },
    imageExterior: "/images/fleet/phenom-300e/exterior.jpg",
    imageInterior: "/images/fleet/phenom-300e/interior.jpg",
    imageGallery: [
      "/images/fleet/phenom-300e/gallery-1.jpg",
      "/images/fleet/phenom-300e/gallery-2.jpg",
      "/images/fleet/phenom-300e/gallery-3.jpg",
    ],
    amenities: [
      "Flat floor throughout cabin",
      "Best-in-class cabin altitude",
      "In-flight entertainment system",
      "Large external baggage area",
      "Private enclosed lavatory",
    ],
    highlights: [
      "Most popular light jet worldwide",
      "Over 450 knot cruise speed",
      "Lufthansa Technik cabin system",
    ],
    idealFor: "Family trips, weekend getaways, European business",
    travelType: "Continental Europe",
  },
  {
    id: "learjet-75-liberty",
    name: "Learjet 75 Liberty",
    manufacturer: "Bombardier",
    category: "super-light-jet",
    categoryLabel: "Super Light Jet",
    tagline: "Iconic speed. Re-engineered for modern comfort.",
    description:
      "The Learjet 75 Liberty delivers legendary climb and cruise speeds. With its distinctive pocket door separating the cockpit and cabin, it offers an unusually private and quiet flight environment.",
    passengers: 8,
    passengersLabel: "6–8 guests",
    range: 2080,
    rangeLabel: "2,080 nm",
    cabinHeight: "1.50 m",
    cabinWidth: "1.56 m",
    baggageVolume: "65 cu ft",
    cruiseSpeed: "465 ktas",
    engines: "Honeywell TFE731-40BR (×2)",
    yearIntroduced: 2020,
    pricePerHour: 4400,
    illustrativeTrip: {
      route: "London → Geneva",
      price: 16500,
      duration: "1h 30m",
    },
    imageExterior: "/images/fleet/learjet-75-liberty/exterior.jpg",
    imageInterior: "/images/fleet/learjet-75-liberty/interior.jpg",
    imageGallery: [
      "/images/fleet/learjet-75-liberty/gallery-1.jpg",
      "/images/fleet/learjet-75-liberty/gallery-2.jpg",
      "/images/fleet/learjet-75-liberty/gallery-3.jpg",
    ],
    amenities: [
      "Forward pocket door for quiet",
      "Executive seating with swivel",
      "High-speed Wi-Fi capability",
      "Touchscreen cabin controls",
    ],
    highlights: [
      "Mach 0.81 high-speed cruise",
      "Unmatched climb performance",
      "Executive pocket door privacy",
    ],
    idealFor: "Time-sensitive executives, point-to-point European routes",
    travelType: "Fast business travel",
  },
  {
    id: "praetor-600",
    name: "Praetor 600",
    manufacturer: "Embraer",
    category: "super-midsize-jet",
    categoryLabel: "Super Mid-Size Jet",
    tagline: "Super-midsize range. Large-cabin composure.",
    description:
      "A game-changer in its class. The Praetor 600 brings intercontinental capability to the super-midsize category, with a cabin altitude of just 5,800 ft at 45,000 ft and full fly-by-wire turbulence reduction.",
    passengers: 10,
    passengersLabel: "8–10 guests",
    range: 4018,
    rangeLabel: "4,018 nm",
    cabinHeight: "1.83 m",
    cabinWidth: "2.08 m",
    baggageVolume: "155 cu ft",
    cruiseSpeed: "466 ktas",
    engines: "Honeywell HTF7500E (×2)",
    yearIntroduced: 2019,
    pricePerHour: 6800,
    illustrativeTrip: {
      route: "London → Dubai",
      price: 28500,
      duration: "6h 45m",
    },
    imageExterior: "/images/fleet/praetor-600/exterior.jpg",
    imageInterior: "/images/fleet/praetor-600/interior.jpg",
    imageGallery: [
      "/images/fleet/praetor-600/gallery-1.jpg",
      "/images/fleet/praetor-600/gallery-2.jpg",
      "/images/fleet/praetor-600/gallery-3.jpg",
    ],
    amenities: [
      "Full fly-by-wire with active turbulence damping",
      "5,800 ft cabin altitude at FL450",
      "Full galley with microwave and oven",
      "Ka-band satellite connectivity",
      "Bespoke Bossa Nova interior option",
      "Lie-flat berthing for 4",
    ],
    highlights: [
      "London to New York nonstop",
      "Class-leading baggage capacity",
      "HEPA air filtration every 2 minutes",
    ],
    idealFor: "Transatlantic hops, long-range leisure, luxury group charters",
    travelType: "Intercontinental",
  },
  {
    id: "challenger-350",
    name: "Challenger 350",
    manufacturer: "Bombardier",
    category: "super-midsize-jet",
    categoryLabel: "Super Mid-Size Jet",
    tagline: "The definitive super-midsize experience.",
    description:
      "The Challenger 350 has set the standard for super-midsize private jets for a decade. Its wide cabin, flat floor, and smooth-ride wing make even coast-to-coast flights feel relaxed and restorative.",
    passengers: 10,
    passengersLabel: "8–10 guests",
    range: 3200,
    rangeLabel: "3,200 nm",
    cabinHeight: "1.83 m",
    cabinWidth: "2.19 m",
    baggageVolume: "106 cu ft",
    cruiseSpeed: "470 ktas",
    engines: "Honeywell HTF7350 (×2)",
    yearIntroduced: 2014,
    pricePerHour: 6500,
    illustrativeTrip: {
      route: "London → Marrakech",
      price: 24500,
      duration: "3h 15m",
    },
    imageExterior: "/images/fleet/challenger-350/exterior.jpg",
    imageInterior: "/images/fleet/challenger-350/interior.jpg",
    imageGallery: [
      "/images/fleet/challenger-350/gallery-1.jpg",
      "/images/fleet/challenger-350/gallery-2.jpg",
      "/images/fleet/challenger-350/gallery-3.jpg",
    ],
    amenities: [
      "Widest cabin in its class",
      "Flat floor with no step-down",
      "In-flight accessible baggage",
      "Sound-insulating door between galley and cabin",
      "HD entertainment with personal device control",
    ],
    highlights: [
      "Decade of best-in-class deliveries",
      "Lowest cabin noise in category",
      "Full galley service capability",
    ],
    idealFor: "Corporate groups, ski trips, Mediterranean escapes",
    travelType: "Transcontinental",
  },
  {
    id: "gulfstream-g550",
    name: "Gulfstream G550",
    manufacturer: "Gulfstream Aerospace",
    category: "heavy-jet",
    categoryLabel: "Heavy Jet",
    tagline: "Enduring prestige. Global reach.",
    description:
      "The Gulfstream G550 is one of private aviation's great achievements. With up to four distinct living zones and the signature oval windows that fill the cabin with natural light, it is a masterclass in long-distance travel.",
    passengers: 16,
    passengersLabel: "12–16 guests",
    range: 6750,
    rangeLabel: "6,750 nm",
    cabinHeight: "1.88 m",
    cabinWidth: "2.24 m",
    baggageVolume: "170 cu ft",
    cruiseSpeed: "488 ktas",
    engines: "Rolls-Royce BR710 (×2)",
    yearIntroduced: 2003,
    pricePerHour: 9500,
    illustrativeTrip: {
      route: "London → Miami",
      price: 45000,
      duration: "9h 00m",
    },
    imageExterior: "/images/fleet/gulfstream-g550/exterior.jpg",
    imageInterior: "/images/fleet/gulfstream-g550/interior.jpg",
    imageGallery: [
      "/images/fleet/gulfstream-g550/gallery-1.jpg",
      "/images/fleet/gulfstream-g550/gallery-2.jpg",
      "/images/fleet/gulfstream-g550/gallery-3.jpg",
    ],
    amenities: [
      "Signature 14 panoramic oval windows",
      "Up to four distinct living areas",
      "Full aft galley and crew rest area",
      "Low cabin altitude (6,000 ft at FL510)",
      "100% fresh air replenishment every 2 minutes",
    ],
    highlights: [
      "Global intercontinental range",
      "Unrivalled cabin natural light",
      "Proven reliability record",
    ],
    idealFor: "Long-haul business, international diplomacy, family global travel",
    travelType: "Intercontinental",
  },
  {
    id: "gulfstream-g650er",
    name: "Gulfstream G650ER",
    manufacturer: "Gulfstream Aerospace",
    category: "ultra-long-range",
    categoryLabel: "Ultra-Long-Range Jet",
    tagline: "Faster. Farther. Without equal.",
    description:
      "The G650ER is a legend among ultra-long-range business jets. It flies near the speed of sound while maintaining a quiet, pressurized cabin environment that arrives you at your destination feeling rested.",
    passengers: 18,
    passengersLabel: "14–18 guests",
    range: 7500,
    rangeLabel: "7,500 nm",
    cabinHeight: "1.91 m",
    cabinWidth: "2.49 m",
    baggageVolume: "195 cu ft",
    cruiseSpeed: "516 ktas",
    engines: "Rolls-Royce BR725 (×2)",
    yearIntroduced: 2014,
    pricePerHour: 13500,
    illustrativeTrip: {
      route: "London → Singapore",
      price: 62000,
      duration: "12h 15m",
    },
    imageExterior: "/images/fleet/gulfstream-g650er/exterior.jpg",
    imageInterior: "/images/fleet/gulfstream-g650er/interior.jpg",
    imageGallery: [
      "/images/fleet/gulfstream-g650er/gallery-1.jpg",
      "/images/fleet/gulfstream-g650er/gallery-2.jpg",
      "/images/fleet/gulfstream-g650er/gallery-3.jpg",
    ],
    amenities: [
      "16 large panoramic oval windows",
      "Four separate living areas including private stateroom",
      "Lowest cabin altitude of any business jet (4,850 ft)",
      "Lie-flat berthing for up to 10 guests",
      "Full forward galley with dedicated chef prep station",
      "Dual lavatories including aft private suite",
    ],
    highlights: [
      "Longest range available",
      "Mach 0.925 cruise speed",
      "Award-winning cabin design",
    ],
    idealFor: "Global travel, ultimate luxury, VIP groups",
    travelType: "Global / Intercontinental",
  },
  {
    id: "global-7500",
    name: "Global 7500",
    manufacturer: "Bombardier",
    category: "ultra-long-range",
    categoryLabel: "Ultra-Long-Range Jet",
    tagline: "Four true living spaces. One remarkable journey.",
    description:
      "The Bombardier Global 7500 redefines what it means to travel. Four distinct living spaces — including a private stateroom and a dedicated crew rest area — make every journey a destination in itself.",
    passengers: 19,
    passengersLabel: "14–19 guests",
    range: 7700,
    rangeLabel: "7,700 nm",
    cabinHeight: "1.88 m",
    cabinWidth: "2.44 m",
    baggageVolume: "195 cu ft",
    cruiseSpeed: "516 ktas",
    engines: "GE Passport (×2)",
    yearIntroduced: 2018,
    pricePerHour: 14000,
    illustrativeTrip: {
      route: "London → Los Angeles",
      price: 59000,
      duration: "10h 30m",
    },
    imageExterior: "/images/fleet/global-7500/exterior.jpg",
    imageInterior: "/images/fleet/global-7500/interior.jpg",
    imageGallery: [
      "/images/fleet/global-7500/gallery-1.jpg",
      "/images/fleet/global-7500/gallery-2.jpg",
      "/images/fleet/global-7500/gallery-3.jpg",
    ],
    amenities: [
      "Four living spaces",
      "Private stateroom with full bed",
      "Dedicated galley suite",
      "Crew rest area",
      "Satellite Wi-Fi",
      "Full entertainment system",
      "Shower & dual lavatories",
    ],
    highlights: [
      "Longest production aircraft",
      "London to Los Angeles nonstop",
      "Four distinct zones",
    ],
    idealFor: "Ultra-long-haul, VIP transport, heads of state",
    travelType: "Global — any distance",
  },
];

/* Combined fleetData: contains both primary categories and individual models for backward compatibility */
export const fleetData: Aircraft[] = [
  ...jetCategoriesData,
  ...aircraftModelsData,
];

export const fleetCategories = [
  { id: "all", label: "All Aircraft Categories" },
  { id: "turboprop", label: "Turboprop" },
  { id: "piston", label: "Piston" },
  { id: "entry-level-jet", label: "Entry Level" },
  { id: "super-light-jet", label: "Super Light" },
  { id: "midsize-jet", label: "Mid-Size" },
  { id: "super-midsize-jet", label: "Super Mid-Size" },
  { id: "heavy-jet", label: "Heavy Jet" },
  { id: "ultra-long-range", label: "Ultra-Long-Range" },
  { id: "vip-airliner", label: "VIP Airliner" },
] as const;
