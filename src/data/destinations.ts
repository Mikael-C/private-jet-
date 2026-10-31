export interface Destination {
  id: string;
  city: string;
  country: string;
  region: "europe" | "middle-east" | "americas" | "asia" | "caribbean";
  regionLabel: string;
  category: "business" | "leisure" | "alpine" | "island";
  categoryLabel: string;
  tagline: string;
  description: string;
  flightTime: string; // from London or regional hub
  airport: string;
  airportCode: string;
  image: string;
  highlights: string[];
  popularFor: string[];
  recommendedAircraft: string;
  fboHandler: string;
}

export const destinations: Destination[] = [
  // --- EUROPE & MEDITERRANEAN ---
  {
    id: "london",
    city: "London",
    country: "United Kingdom",
    region: "europe",
    regionLabel: "United Kingdom",
    category: "business",
    categoryLabel: "Global Financial Hub",
    tagline: "The capital of European private aviation.",
    description:
      "Arrive at dedicated private jet gateways like Farnborough, Biggin Hill, or RAF Northolt. Zero airline congestion, direct tarmac transfers, and rapid access to Mayfair and the City.",
    flightTime: "Primary European Hub",
    airport: "Farnborough (FAB) / Biggin Hill (BQH)",
    airportCode: "FAB",
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&fit=crop&q=80",
    highlights: ["Mayfair", "The City", "Farnborough VIP", "Knightsbridge"],
    popularFor: ["Global finance", "Frieze London", "Wimbledon VIP", "Royal Ascot"],
    recommendedAircraft: "Super Midsize / Heavy Jet",
    fboHandler: "TAG Farnborough / Biggin Hill Executive Handling",
  },
  {
    id: "nice-cote-dazur",
    city: "Nice & Cannes",
    country: "France",
    region: "europe",
    regionLabel: "French Riviera",
    category: "leisure",
    categoryLabel: "Mediterranean Riviera",
    tagline: "The Riviera, orchestrated to perfection.",
    description:
      "Touch down right on the Mediterranean coastline. Rapid helicopter transfers to Monaco in 7 minutes, or private chauffeur to Cannes and Cap d'Antibes directly from the VIP ramp.",
    flightTime: "2h 00m from London",
    airport: "Nice Côte d'Azur (NCE) / Cannes (CEQ)",
    airportCode: "NCE",
    image:
      "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?w=800&fit=crop&q=80",
    highlights: ["Cannes", "Monaco", "Antibes", "St-Tropez Yacht Haven"],
    popularFor: ["Cannes Film Festival", "Monaco Grand Prix", "Monaco Yacht Show"],
    recommendedAircraft: "Midsize Jet / Super Midsize",
    fboHandler: "Signature Flight Support NCE / Cannes Executive FBO",
  },
  {
    id: "paris-le-bourget",
    city: "Paris",
    country: "France",
    region: "europe",
    regionLabel: "Western Europe",
    category: "business",
    categoryLabel: "Haute Couture & Commerce",
    tagline: "Europe's busiest dedicated business airport.",
    description:
      "Paris Le Bourget is exclusively dedicated to private aviation with 8 VIP terminals. Avoid Charles de Gaulle entirely and reach central Paris or Versailles in record time.",
    flightTime: "1h 15m from London",
    airport: "Paris Le Bourget (LBG)",
    airportCode: "LBG",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&fit=crop&q=80",
    highlights: ["Place Vendôme", "Le Bourget VIP", "Versailles", "Triangle d'Or"],
    popularFor: ["Paris Fashion Week", "International Air Show", "Luxury Retail"],
    recommendedAircraft: "Light Jet / Midsize Jet",
    fboHandler: "Jet Aviation Paris / Astonsky VIP Terminal",
  },
  {
    id: "geneva",
    city: "Geneva",
    country: "Switzerland",
    region: "europe",
    regionLabel: "Switzerland & Alps",
    category: "business",
    categoryLabel: "Diplomacy & Private Banking",
    tagline: "Gateway to international diplomacy and Mont Blanc.",
    description:
      "Land at Geneva Cointrin's executive aviation apron with panoramic views of Lake Geneva and Mont Blanc. Convenient access for diplomatic summits and luxury ski chalets.",
    flightTime: "1h 40m from London",
    airport: "Geneva Airport (GVA)",
    airportCode: "GVA",
    image:
      "https://images.unsplash.com/photo-1574701148212-8518049c7b2c?w=800&fit=crop&q=80",
    highlights: ["Lake Geneva", "Rue du Rhône", "Chamonix link", "Diplomatic Quarter"],
    popularFor: ["Watches and Wonders", "UN Summits", "Alpine Winter Sports"],
    recommendedAircraft: "Midsize / Super Midsize",
    fboHandler: "TAG Aviation / Jet Aviation Geneva",
  },
  {
    id: "zurich",
    city: "Zurich",
    country: "Switzerland",
    region: "europe",
    regionLabel: "Switzerland",
    category: "business",
    categoryLabel: "Swiss Wealth Management",
    tagline: "Precision Swiss connectivity and discretion.",
    description:
      "Zurich Airport General Aviation Center offers streamlined private customs and quick road or helicopter transfers into Paradeplatz and the Engadin valley.",
    flightTime: "1h 45m from London",
    airport: "Zurich Airport (ZRH)",
    airportCode: "ZRH",
    image:
      "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?w=800&fit=crop&q=80",
    highlights: ["Bahnhofstrasse", "Paradeplatz", "Lake Zurich", "Davos Connection"],
    popularFor: ["World Economic Forum (WEF)", "Private banking", "Art Basel"],
    recommendedAircraft: "Super Midsize / Heavy Jet",
    fboHandler: "ExecuJet / Cat Aviation Zurich",
  },
  {
    id: "samedan-st-moritz",
    city: "St. Moritz / Samedan",
    country: "Switzerland",
    region: "europe",
    regionLabel: "Swiss Alps",
    category: "alpine",
    categoryLabel: "High-Altitude Altiport",
    tagline: "Europe's highest airport at 5,600 feet.",
    description:
      "Fly directly into the Engadin valley, only 10 minutes from St. Moritz's legendary palaces. Strict mountain crew requirements and weather minima handled by Orbelo's mountain flight desk.",
    flightTime: "1h 55m from London",
    airport: "Samedan Engadin Airport (SMV / LSZS)",
    airportCode: "SMV",
    image:
      "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=800&fit=crop&q=80",
    highlights: ["St. Moritz Palace", "Corviglia", "Suvretta House", "White Turf"],
    popularFor: ["White Turf horse racing", "Snow Polo World Cup", "Winter ski summits"],
    recommendedAircraft: "Super Midsize / Pilatus PC-24",
    fboHandler: "Engadin Airport AG VIP Handling",
  },
  {
    id: "courchevel",
    city: "Courchevel",
    country: "France",
    region: "europe",
    regionLabel: "French Alps",
    category: "alpine",
    categoryLabel: "Category C Altiport",
    tagline: "The world's most famous alpine runway.",
    description:
      "With its 537-meter uphill sloping runway, Courchevel requires special Category C pilot authorization. Land directly on the ski slopes or connect seamlessly via Chambéry / Geneva.",
    flightTime: "1h 50m to Chambéry + Heli",
    airport: "Courchevel Altiport (CVF / LFLJ)",
    airportCode: "CVF",
    image:
      "https://images.unsplash.com/photo-1548777123-e216912df7d8?w=800&fit=crop&q=80",
    highlights: ["Les Trois Vallées", "1850 Chalets", "Slope-side dining", "Altiport Lounge"],
    popularFor: ["Ski-in ski-out luxury", "Russian New Year", "Alpine retreats"],
    recommendedAircraft: "Turboprop STOL / Alpine Qualified Helicopters",
    fboHandler: "Courchevel Alpine Operations",
  },
  {
    id: "ibiza",
    city: "Ibiza",
    country: "Spain",
    region: "europe",
    regionLabel: "Balearic Islands",
    category: "leisure",
    categoryLabel: "Balearic Island Haven",
    tagline: "The Mediterranean's premier summer escape.",
    description:
      "Arrive directly on the island without airline delays. Private tarmac escort whisking you straight to Marina Botafoch or private clifftop villas in Es Cubells.",
    flightTime: "2h 20m from London",
    airport: "Ibiza Airport (IBZ)",
    airportCode: "IBZ",
    image:
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&fit=crop&q=80",
    highlights: ["Marina Botafoch", "Formentera day charters", "Es Vedrà", "Dalt Vila"],
    popularFor: ["Summer residency opening parties", "Yacht charters", "Wellness retreats"],
    recommendedAircraft: "Midsize Jet / Super Midsize",
    fboHandler: "Ibiza VIP Executive / Gestair FBO",
  },
  {
    id: "mykonos",
    city: "Mykonos",
    country: "Greece",
    region: "europe",
    regionLabel: "Aegean Islands",
    category: "island",
    categoryLabel: "Cyclades Luxury",
    tagline: "Chic island life without commercial queues.",
    description:
      "Private charter gives you priority slot booking into Mykonos during the peak summer months. Helicopter shuttles to Delos, Santorini, and private superyachts.",
    flightTime: "3h 40m from London",
    airport: "Mykonos Airport (JMK)",
    airportCode: "JMK",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&fit=crop&q=80",
    highlights: ["Psarou Beach", "Little Venice", "Scorpios", "Cyclades yachting"],
    popularFor: ["Summer beach clubs", "Island hopping", "Private wedding retreats"],
    recommendedAircraft: "Super Midsize / Heavy Jet",
    fboHandler: "Universal Aviation / Goldair Handling VIP",
  },

  // --- MIDDLE EAST ---
  {
    id: "dubai",
    city: "Dubai",
    country: "United Arab Emirates",
    region: "middle-east",
    regionLabel: "Arabian Gulf",
    category: "business",
    categoryLabel: "Global Aviation Crossroads",
    tagline: "Dubai, without the commercial crowds.",
    description:
      "Land at Al Maktoum VIP Terminal (DWC) or Dubai International (DXB). World-class private terminals featuring private duty-free suites, Michelin catering, and direct apron limousine service.",
    flightTime: "6h 45m from London",
    airport: "Al Maktoum (DWC) / Dubai Intl (DXB)",
    airportCode: "DWC",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&fit=crop&q=80",
    highlights: ["DIFC", "Palm Jumeirah", "Emirates Hills", "Abu Dhabi link"],
    popularFor: ["Global business summits", "COP conferences", "Formula 1 Abu Dhabi"],
    recommendedAircraft: "Heavy Jet / Ultra Long Range",
    fboHandler: "Jetex Dubai / ExecuJet VIP Terminal",
  },
  {
    id: "doha",
    city: "Doha",
    country: "Qatar",
    region: "middle-east",
    regionLabel: "Arabian Gulf",
    category: "business",
    categoryLabel: "Diplomatic & Sovereign Center",
    tagline: "Modern sovereign luxury and rapid transit.",
    description:
      "Arrive at Doha International Executive Terminal with discrete VIP fast-tracking. Ideal for diplomatic missions, energy conferences, and sovereign investment delegations.",
    flightTime: "6h 30m from London",
    airport: "Doha International (DIA) / Hamad (DOH)",
    airportCode: "DIA",
    image:
      "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=800&fit=crop&q=80",
    highlights: ["West Bay", "The Pearl", "Katara Cultural Village", "Lusail"],
    popularFor: ["Energy summits", "Doha Forum", "FIFA / International athletics"],
    recommendedAircraft: "Heavy Jet / Ultra Long Range",
    fboHandler: "Qatar Executive Premium Terminal",
  },

  // --- THE AMERICAS ---
  {
    id: "new-york",
    city: "New York",
    country: "United States",
    region: "americas",
    regionLabel: "East Coast USA",
    category: "business",
    categoryLabel: "Financial Capital",
    tagline: "Arrive rested and ready for Manhattan.",
    description:
      "Fly transcontinental or transatlantic directly into Teterboro (TEB), just 12 miles from Midtown. Blade helicopter transfers to the East 34th Street Heliport in 6 minutes.",
    flightTime: "7h 30m from London",
    airport: "Teterboro Airport (TEB) / Westchester (HPN)",
    airportCode: "TEB",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&fit=crop&q=80",
    highlights: ["Manhattan", "Hamptons transfer", "Central Park", "Wall Street"],
    popularFor: ["United Nations General Assembly", "Wall Street M&A", "Met Gala"],
    recommendedAircraft: "Ultra Long Range (Gulfstream G650 / Global 7500)",
    fboHandler: "Meridian Teterboro / Jet Aviation TEB",
  },
  {
    id: "miami",
    city: "Miami",
    country: "United States",
    region: "americas",
    regionLabel: "Florida & Latin Gateway",
    category: "leisure",
    categoryLabel: "Coastal Glamour & Tech",
    tagline: "Miami Opa-locka: the gateway to South Beach.",
    description:
      "Opa-locka Executive Airport (OPF) provides premier VIP ramps with opulent lounges, private security escorts, and zero commercial runway congestion.",
    flightTime: "8h 45m from London",
    airport: "Miami Opa-locka Executive (OPF)",
    airportCode: "OPF",
    image:
      "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=800&fit=crop&q=80",
    highlights: ["South Beach", "Brickell", "Star Island", "Biscayne Bay"],
    popularFor: ["Art Basel Miami Beach", "Miami Grand Prix (F1)", "Winter yachting"],
    recommendedAircraft: "Heavy Jet / Ultra Long Range",
    fboHandler: "Fontainebleau Aviation / Atlantic Aviation OPF",
  },
  {
    id: "los-angeles",
    city: "Los Angeles",
    country: "United States",
    region: "americas",
    regionLabel: "West Coast USA",
    category: "business",
    categoryLabel: "Entertainment & Innovation",
    tagline: "Van Nuys: the world's most iconic private jet port.",
    description:
      "Van Nuys (VNY) serves the heart of Hollywood, Silicon Beach, and Beverly Hills with discrete VIP handling, private customs clearance, and armored vehicle tarmac boarding.",
    flightTime: "11h 00m from London",
    airport: "Van Nuys Airport (VNY)",
    airportCode: "VNY",
    image:
      "https://images.unsplash.com/photo-1580655653885-65763b2597d0?w=800&fit=crop&q=80",
    highlights: ["Beverly Hills", "Bel Air", "Malibu", "Silicon Beach"],
    popularFor: ["Academy Awards", "Studio negotiations", "West Coast tech ventures"],
    recommendedAircraft: "Ultra Long Range (Global 7500 / Falcon 8X)",
    fboHandler: "Signature Flight Support / Castle & Cooke VNY",
  },
  {
    id: "aspen",
    city: "Aspen",
    country: "United States",
    region: "americas",
    regionLabel: "Colorado Rockies",
    category: "alpine",
    categoryLabel: "Rocky Mountain Luxury",
    tagline: "Direct into Pitkin County's mountain corridor.",
    description:
      "Fly into the Rockies without connecting in Denver. Aspen's mountain runway demands high-performance aircraft and experienced flight crews—our specialty at Orbelo.",
    flightTime: "9h 30m from London (1 tech stop)",
    airport: "Aspen Pitkin County (ASE / KASE)",
    airportCode: "ASE",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&fit=crop&q=80",
    highlights: ["Ajax Mountain", "Red Mountain", "Snowmass", "Hotel Jerome"],
    popularFor: ["Aspen Ideas Festival", "Winter ski retreats", "X Games"],
    recommendedAircraft: "Super Midsize / Heavy Jet (Challenger 3500)",
    fboHandler: "Atlantic Aviation Aspen",
  },
  {
    id: "sao-paulo",
    city: "São Paulo",
    country: "Brazil",
    region: "americas",
    regionLabel: "South America",
    category: "business",
    categoryLabel: "Latin American Commerce",
    tagline: "São Paulo Catarina: South America's dedicated private airport.",
    description:
      "Touch down at Catarina Executive Airport (SBJH), South America's premier dedicated private aviation aerodrome, featuring a 2,470m runway and direct helicopter shuttle to Faria Lima.",
    flightTime: "11h 30m from London",
    airport: "São Paulo Catarina Executive (SBJH / JHF)",
    airportCode: "SBJH",
    image:
      "https://images.unsplash.com/photo-1543059080-f9b1272213d5?w=800&fit=crop&q=80",
    highlights: ["Avenida Faria Lima", "Jardins", "Catarina Heliport", "Ibirapuera"],
    popularFor: ["Latin American agro & banking", "São Paulo F1 Grand Prix", "Bienal"],
    recommendedAircraft: "Ultra Long Range (Gulfstream G650ER)",
    fboHandler: "Catarina Executive Airport FBO",
  },

  // --- CARIBBEAN ---
  {
    id: "st-barts",
    city: "St. Barts",
    country: "French West Indies",
    region: "caribbean",
    regionLabel: "Caribbean",
    category: "island",
    categoryLabel: "Exclusive Island Haven",
    tagline: "St. Barts, on your personal schedule.",
    description:
      "Gustaf III Airport features one of the most thrilling approaches in aviation over the Saint-Jean hill. Connect seamlessly from San Juan or Sint Maarten in specialized STOL aircraft.",
    flightTime: "9h 15m to SXM + 12m STOL hop",
    airport: "Gustaf III Airport (SBH)",
    airportCode: "SBH",
    image:
      "https://images.unsplash.com/photo-1559494007-9f5847c49d94?w=800&fit=crop&q=80",
    highlights: ["Gustavia Harbor", "Shell Beach", "Eden Rock", "Colombier"],
    popularFor: ["New Year's Eve yacht rendezvous", "Winter sun", "St. Barth Bucket Regatta"],
    recommendedAircraft: "Pilatus PC-12 / STOL Turboprop (or SXM Heavy link)",
    fboHandler: "St. Barth Executive FBO / Gustaf III VIP",
  },

  // --- ASIA & INDIAN OCEAN ---
  {
    id: "tokyo",
    city: "Tokyo",
    country: "Japan",
    region: "asia",
    regionLabel: "East Asia",
    category: "business",
    categoryLabel: "Imperial Metropolis",
    tagline: "Precision entry into Japan's executive gateway.",
    description:
      "Haneda (HND) VIP Terminal offers immediate 20-minute limousine access to Ginza and Marunouchi, with Japanese omotenashi hospitality at every touchpoint.",
    flightTime: "13h 45m from London",
    airport: "Tokyo Haneda (HND) / Narita (NRT)",
    airportCode: "HND",
    image:
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&fit=crop&q=80",
    highlights: ["Ginza", "Roppongi Hills", "Marunouchi", "Mount Fuji Flyover"],
    popularFor: ["Tokyo Auto Salon", "Corporate cross-border mergers", "Cherry Blossom season"],
    recommendedAircraft: "Ultra Long Range (Bombardier Global 7500)",
    fboHandler: "Universal Aviation / JAS Haneda VIP",
  },
  {
    id: "singapore",
    city: "Singapore",
    country: "Singapore",
    region: "asia",
    regionLabel: "Southeast Asia",
    category: "business",
    categoryLabel: "Asian Wealth Capital",
    tagline: "Seletar Airport: Singapore's exclusive business terminal.",
    description:
      "Bypass Changi airline terminals completely. Seletar Airport (XSP) is designed solely for corporate jets, with lightning-fast customs and 15-minute expressway links to Marina Bay.",
    flightTime: "13h 15m from London",
    airport: "Singapore Seletar Airport (XSP)",
    airportCode: "XSP",
    image:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&fit=crop&q=80",
    highlights: ["Marina Bay", "Sentosa Cove", "Orchard Road", "Raffles Hotel"],
    popularFor: ["Singapore Grand Prix (F1)", "Global family office summits", "Asia Tech x"],
    recommendedAircraft: "Ultra Long Range (Gulfstream G700 / G650ER)",
    fboHandler: "Jet Aviation Singapore / Hawker Pacific Seletar",
  },
  {
    id: "maldives",
    city: "Malé & The Atolls",
    country: "Maldives",
    region: "asia",
    regionLabel: "Indian Ocean",
    category: "island",
    categoryLabel: "Private Island Sanctuary",
    tagline: "The world's most secluded private haven.",
    description:
      "Arrive at Velana International's private CIP lounge, where our flight concierge coordinates your transition directly to private resort twin-otter seaplanes or luxury yachts.",
    flightTime: "10h 30m from London",
    airport: "Velana International Airport (MLE)",
    airportCode: "MLE",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&fit=crop&q=80",
    highlights: ["Private Atoll resorts", "Seaplane tarmac transfer", "Overwater villas"],
    popularFor: ["Winter wellness retreats", "Honeymoons", "Scuba expeditions"],
    recommendedAircraft: "Heavy Jet / Ultra Long Range",
    fboHandler: "Maldives Airports Company CIP Terminal",
  },
];

export const destinationRegions = [
  { id: "all", label: "All Destinations" },
  { id: "europe", label: "Europe & Alps" },
  { id: "americas", label: "The Americas" },
  { id: "middle-east", label: "Middle East" },
  { id: "asia", label: "Asia & Indian Ocean" },
  { id: "caribbean", label: "Caribbean" },
] as const;

export const destinationCategories = [
  { id: "all", label: "All Types" },
  { id: "business", label: "Business Hubs" },
  { id: "leisure", label: "Coastal & Leisure" },
  { id: "alpine", label: "Alpine & Ski" },
  { id: "island", label: "Islands & Atolls" },
] as const;
