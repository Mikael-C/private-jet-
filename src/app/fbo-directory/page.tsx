"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  Phone,
  Mail,
  Radio,
  ShieldCheck,
  CheckCircle2,
  Copy,
  Globe2,
  ArrowLeft,
  Building2,
  Plane,
  AlertTriangle,
  Sparkles,
} from "lucide-react";

interface FBOEntry {
  code: string;
  icao?: string;
  airport: string;
  city: string;
  country: string;
  region: "europe" | "americas" | "middle-east" | "asia" | "africa";
  handler: string;
  phone: string;
  email: string;
  frequency?: string;
  address: string;
  verified: boolean;
  restricted?: boolean;
  restrictedNote?: string;
}

const fboDirectory: FBOEntry[] = [
  // ─── UNITED KINGDOM ──────────────────────────────
  {
    code: "FAB", icao: "EGLF", airport: "Farnborough Airport", city: "Farnborough", country: "United Kingdom", region: "europe",
    handler: "TAG Farnborough / Farnborough Airport Operations", phone: "+44 1252 375 300", email: "ops@farnboroughairport.com",
    frequency: "130.405 MHz", address: "Farnborough Airport, Hampshire GU14 6XA, UK", verified: true,
  },
  {
    code: "BQH", icao: "EGKB", airport: "Biggin Hill Airport", city: "Biggin Hill", country: "United Kingdom", region: "europe",
    handler: "Biggin Hill Executive Handling Ltd", phone: "+44 1959 578 500", email: "handling@bigginhillairport.com",
    frequency: "131.980 MHz", address: "Biggin Hill Airport, Bromley TN16 3BN, UK", verified: true,
  },
  {
    code: "LTN", icao: "EGGW", airport: "London Luton Airport", city: "Luton", country: "United Kingdom", region: "europe",
    handler: "Signature Aviation / Harrods Aviation Luton", phone: "+44 1582 724 182", email: "ltn@signatureflight.co.uk",
    frequency: "129.725 MHz", address: "Percival Way, Luton LU2 9LY, UK", verified: true,
  },
  {
    code: "BHD", icao: "EGAC", airport: "Belfast City George Best Airport", city: "Belfast", country: "United Kingdom", region: "europe",
    handler: "Belfast City VIP Executive Handling", phone: "+44 28 9093 9093", email: "vip@belfastcityairport.com",
    frequency: "130.750 MHz", address: "Airport Road, Belfast BT3 9JH, UK", verified: true,
  },
  {
    code: "OXF", icao: "EGTK", airport: "Oxford Airport", city: "Oxford", country: "United Kingdom", region: "europe",
    handler: "Oxford Aviation Handling", phone: "+44 1865 290 600", email: "ops@oxfordairport.co.uk",
    address: "Langford Lane, Kidlington, Oxfordshire OX5 1RA, UK", verified: true,
  },

  // ─── FRANCE ──────────────────────────────────────
  {
    code: "LBG", icao: "LFPB", airport: "Paris Le Bourget Airport", city: "Paris", country: "France", region: "europe",
    handler: "Jet Aviation / Astonsky VIP Terminal", phone: "+33 1 48 35 88 88", email: "lbg@jetaviation.com",
    frequency: "130.150 MHz", address: "Aéroport de Paris-Le Bourget, 93350 Le Bourget, France", verified: true,
  },
  {
    code: "NCE", icao: "LFMN", airport: "Nice Côte d'Azur Airport", city: "Nice", country: "France", region: "europe",
    handler: "Signature Flight Support NCE / Aviapartner", phone: "+33 4 93 21 00 10", email: "nce@signatureflight.com",
    frequency: "131.425 MHz", address: "Aéroport Nice Côte d'Azur, 06281 Nice, France", verified: true,
  },
  {
    code: "CEQ", icao: "LFMD", airport: "Cannes Mandelieu Airport", city: "Cannes", country: "France", region: "europe",
    handler: "Cannes Aviation Business / Aéroports Côte d'Azur", phone: "+33 4 93 90 40 40", email: "cannes.fbo@cote-dazur.aeroport.fr",
    frequency: "122.150 MHz", address: "245 Ave Francis Tonner, 06150 Cannes, France", verified: true,
  },
  {
    code: "LTT", icao: "LFTZ", airport: "Saint-Tropez La Môle Airport", city: "Saint-Tropez", country: "France", region: "europe",
    handler: "SEAST – Société d'Exploitation de l'Aéroport de Saint-Tropez", phone: "+33 4 94 54 76 40", email: "ops@sainttropez.aeroport.fr",
    frequency: "118.130 MHz", address: "31 Route du Canadel, 83310 La Môle, France", verified: true,
    restricted: true, restrictedNote: "Category B mountain approach with circuit height limitations. Special crew briefing required.",
  },
  {
    code: "CVF", icao: "LFLJ", airport: "Courchevel Altiport", city: "Courchevel", country: "France", region: "europe",
    handler: "Courchevel Alpine Operations – Altiport Authority", phone: "+33 4 79 08 26 02", email: "altiport@courchevel.com",
    frequency: "120.080 MHz", address: "Rue de l'Altiport, 73120 Courchevel, France", verified: true,
    restricted: true, restrictedNote: "Category C runway (537m uphill slope, 18.5% gradient). Mandatory Category C Captain certification and prior slot clearance required.",
  },

  // ─── SWITZERLAND ─────────────────────────────────
  {
    code: "GVA", icao: "LSGG", airport: "Geneva Airport", city: "Geneva", country: "Switzerland", region: "europe",
    handler: "TAG Aviation / Jet Aviation Geneva VIP FBO", phone: "+41 22 717 0000", email: "gva.handling@tagaviation.com",
    frequency: "130.600 MHz", address: "Chemin des Papillons 20, 1215 Geneva Airport, Switzerland", verified: true,
  },
  {
    code: "ZRH", icao: "LSZH", airport: "Zurich Airport – General Aviation Center", city: "Zurich", country: "Switzerland", region: "europe",
    handler: "ExecuJet / Cat Aviation Zurich", phone: "+41 44 804 1616", email: "fbo.zurich@execujet.com",
    frequency: "130.850 MHz", address: "General Aviation Center, Zurich Airport, 8058 Zurich, Switzerland", verified: true,
  },
  {
    code: "SMV", icao: "LSZS", airport: "Samedan Engadin Airport", city: "St. Moritz / Samedan", country: "Switzerland", region: "europe",
    handler: "Engadin Airport AG VIP Handling", phone: "+41 81 851 08 51", email: "fbo@engadin-airport.ch",
    frequency: "135.330 MHz", address: "Plazza Aviatica 2, 7503 Samedan, Switzerland", verified: true,
    restricted: true, restrictedNote: "High-altitude mountain airport at 5,600ft. Cold weather operations and mountain experience required.",
  },
  {
    code: "SIR", icao: "LSGS", airport: "Sion Airport", city: "Sion", country: "Switzerland", region: "europe",
    handler: "Sion Executive Aviation / Air-Glaciers VIP", phone: "+41 27 329 13 13", email: "ops@aeroport-sion.ch",
    frequency: "120.630 MHz", address: "Route de l'Aéroport, 1950 Sion, Switzerland", verified: true,
  },

  // ─── ITALY ────────────────────────────────────────
  {
    code: "LIN", icao: "LIML", airport: "Milan Linate Airport – Prime Terminal", city: "Milan", country: "Italy", region: "europe",
    handler: "Aviapartner / Linate Prime VIP Terminal", phone: "+39 02 2320 0219", email: "linateprime@aviapartner.aero",
    frequency: "128.900 MHz", address: "Viale Forlanini 1, 20090 Milan, Italy", verified: true,
  },
  {
    code: "FCO", icao: "LIRF", airport: "Rome Fiumicino – Private Terminal", city: "Rome", country: "Italy", region: "europe",
    handler: "Jet Aviation Rome / Aviapartner VIP", phone: "+39 06 6595 0480", email: "rome@jetaviation.com",
    frequency: "127.000 MHz", address: "Via dell'Aeroporto, 00054 Fiumicino, Italy", verified: true,
  },
  {
    code: "VCE", icao: "LIPZ", airport: "Venice Marco Polo Airport – VIP Terminal", city: "Venice", country: "Italy", region: "europe",
    handler: "Alisud Executive / Venice VIP Handling", phone: "+39 041 260 7111", email: "vip@veniceairport.it",
    frequency: "131.500 MHz", address: "Via Galileo Galilei, 30173 Venice, Italy", verified: true,
  },

  // ─── SPAIN ───────────────────────────────────────
  {
    code: "IBZ", icao: "LEIB", airport: "Ibiza Airport", city: "Ibiza", country: "Spain", region: "europe",
    handler: "Ibiza VIP Executive / Gestair Private Jet FBO", phone: "+34 971 809 000", email: "vip@aeropuertodeibiza.com",
    frequency: "119.200 MHz", address: "Aeropuerto de Ibiza, 07820 Sant Jordi, Ibiza, Spain", verified: true,
  },
  {
    code: "AGP", icao: "LEMG", airport: "Málaga Airport", city: "Marbella / Málaga", country: "Spain", region: "europe",
    handler: "Signature Aviation Málaga / AviaGestion", phone: "+34 952 048 838", email: "malaga@signatureaviation.com",
    frequency: "119.700 MHz", address: "Aeropuerto de Málaga-Costa del Sol, 29004 Málaga, Spain", verified: true,
  },

  // ─── MONACO ──────────────────────────────────────
  {
    code: "MCM", icao: "LNMC", airport: "Monaco Héliport", city: "Monaco", country: "Monaco", region: "europe",
    handler: "Monaco Air / Heli Air Monaco VIP Handling", phone: "+377 92 05 00 50", email: "ops@heliairmonaco.com",
    frequency: "120.975 MHz", address: "Place des Moulins, 98000 Monaco", verified: true,
    restricted: true, restrictedNote: "Helicopter operations only. Private Rotor-Wing coordination and Monaco ATC slot required.",
  },

  // ─── GREECE ──────────────────────────────────────
  {
    code: "JMK", icao: "LGMK", airport: "Mykonos Airport", city: "Mykonos", country: "Greece", region: "europe",
    handler: "Universal Aviation / Goldair Handling VIP", phone: "+30 22890 79000", email: "vip@goldairhandling.gr",
    frequency: "128.100 MHz", address: "Mykonos Airport, 84600 Mykonos, Greece", verified: true,
  },
  {
    code: "JTR", icao: "LGSR", airport: "Santorini Airport – VIP Terminal", city: "Santorini", country: "Greece", region: "europe",
    handler: "Aviacon / Goldair VIP Santorini", phone: "+30 22860 28400", email: "vip@santoriniairport.com",
    frequency: "119.200 MHz", address: "Santorini National Airport, 84700 Fira, Greece", verified: true,
  },
  {
    code: "ATH", icao: "LGAV", airport: "Athens Eleftherios Venizelos – Skyserv", city: "Athens", country: "Greece", region: "europe",
    handler: "Skyserv / Goldair Handling Athens", phone: "+30 210 353 0200", email: "fbo@skyserv.gr",
    frequency: "129.600 MHz", address: "Athens International Airport, 19019 Spata, Greece", verified: true,
  },

  // ─── PORTUGAL ─────────────────────────────────────
  {
    code: "LIS", icao: "LPPT", airport: "Lisbon Humberto Delgado Airport – VIP", city: "Lisbon", country: "Portugal", region: "europe",
    handler: "Servair / NAV Portugal VIP Executive", phone: "+351 218 413 500", email: "vip@ana.pt",
    frequency: "121.750 MHz", address: "Aeroporto de Lisboa, 1749-078 Lisbon, Portugal", verified: true,
  },

  // ─── MIDDLE EAST ──────────────────────────────────
  {
    code: "DXB", icao: "OMDB", airport: "Dubai International Airport – VIP Terminal", city: "Dubai", country: "UAE", region: "middle-east",
    handler: "Jetex Dubai VIP Terminal / ExecuJet Middle East", phone: "+971 4 212 4400", email: "dubai@jetex.com",
    frequency: "121.675 MHz", address: "Dubai International Airport, Terminal 2 VIP, Dubai, UAE", verified: true,
  },
  {
    code: "DWC", icao: "OMDW", airport: "Al Maktoum International Airport – VIP", city: "Dubai", country: "UAE", region: "middle-east",
    handler: "Dubai South VIP Executive Terminal", phone: "+971 4 824 3000", email: "vip@dubaisouth.ae",
    frequency: "130.025 MHz", address: "Al Maktoum International Airport, Dubai World Central, UAE", verified: true,
  },
  {
    code: "AUH", icao: "OMAA", airport: "Abu Dhabi International Airport – ADAC", city: "Abu Dhabi", country: "UAE", region: "middle-east",
    handler: "Abu Dhabi Aviation Company (ADAC) VIP", phone: "+971 2 508 9000", email: "vip@adac.ae",
    frequency: "119.200 MHz", address: "Abu Dhabi Airport, Al Samha Area, Abu Dhabi, UAE", verified: true,
  },
  {
    code: "DOH", icao: "OTHH", airport: "Hamad International Airport – Qatar Executive", city: "Doha", country: "Qatar", region: "middle-east",
    handler: "Qatar Executive Premium Terminal / Hamad FBO", phone: "+974 4010 7000", email: "qrexecutive@qatarairways.com.qa",
    frequency: "118.075 MHz", address: "Hamad International Airport, Doha, Qatar", verified: true,
  },
  {
    code: "RUH", icao: "OERK", airport: "King Khalid International Airport – VIP", city: "Riyadh", country: "Saudi Arabia", region: "middle-east",
    handler: "Execujet / Saudia Aerospace VIP Handling", phone: "+966 11 220 0000", email: "riyadh@execujet.com",
    frequency: "127.700 MHz", address: "King Khalid International Airport, Riyadh 11564, Saudi Arabia", verified: true,
  },

  // ─── AMERICAS ─────────────────────────────────────
  {
    code: "TEB", icao: "KTEB", airport: "Teterboro Airport", city: "New York (NJ)", country: "United States", region: "americas",
    handler: "Meridian Teterboro / Jet Aviation TEB", phone: "+1 201 288 5040", email: "fbo@meridian.aero",
    frequency: "129.900 MHz", address: "485 Industrial Ave, Teterboro, NJ 07608, USA", verified: true,
  },
  {
    code: "VNY", icao: "KVNY", airport: "Van Nuys Airport", city: "Los Angeles", country: "United States", region: "americas",
    handler: "Signature Aviation / Castle & Cooke VNY", phone: "+1 818 786 8530", email: "vny@signatureflight.com",
    frequency: "129.850 MHz", address: "7401 Hayvenhurst Ave, Van Nuys, CA 91406, USA", verified: true,
  },
  {
    code: "OPF", icao: "KOPF", airport: "Miami Opa-locka Executive Airport", city: "Miami", country: "United States", region: "americas",
    handler: "Fontainebleau Aviation / Atlantic Aviation OPF", phone: "+1 305 685 4646", email: "fbo@fontainebleauaviation.com",
    frequency: "131.750 MHz", address: "14200 NW 42nd Ave, Opa-locka, FL 33054, USA", verified: true,
  },
  {
    code: "ASE", icao: "KASE", airport: "Aspen Pitkin County Airport", city: "Aspen", country: "United States", region: "americas",
    handler: "Atlantic Aviation Aspen", phone: "+1 970 920 2016", email: "ase@atlanticaviation.com",
    frequency: "130.000 MHz", address: "69 Airport Rd, Aspen, CO 81611, USA", verified: true,
    restricted: true, restrictedNote: "Mountain airport with surrounding terrain at 7,820ft MSL. High-altitude performance calculations and mountain crew experience required.",
  },
  {
    code: "HPN", icao: "KHPN", airport: "Westchester County Airport", city: "White Plains (NY)", country: "United States", region: "americas",
    handler: "Million Air / Signature HPN Westchester", phone: "+1 914 995 4800", email: "hpn@millionair.com",
    frequency: "119.725 MHz", address: "240 Airport Rd, White Plains, NY 10604, USA", verified: true,
  },
  {
    code: "APA", icao: "KAPA", airport: "Centennial Airport", city: "Denver", country: "United States", region: "americas",
    handler: "Signature Aviation APA / Atlantic Aviation Centennial", phone: "+1 303 790 0598", email: "apa@signatureflight.com",
    frequency: "128.175 MHz", address: "7800 S Peoria St, Englewood, CO 80112, USA", verified: true,
  },
  {
    code: "SBH", icao: "TFFJ", airport: "Gustaf III Airport – St. Barts", city: "St. Barts", country: "French West Indies", region: "americas",
    handler: "St. Barth Executive FBO / Gustaf III VIP", phone: "+590 590 27 61 90", email: "ops@stbarthexecutive.com",
    frequency: "118.450 MHz", address: "Aéroport Gustave III, St. Jean, 97133 St. Barthélemy", verified: true,
    restricted: true, restrictedNote: "Extremely short runway (880m). STOL-certified aircraft only. Maximum MTOW restrictions apply. Mandatory SBH checkout for all pilots.",
  },
  {
    code: "SBJH", airport: "São Paulo Catarina Executive Airport", city: "São Paulo", country: "Brazil", region: "americas",
    handler: "Catarina Executive Airport FBO", phone: "+55 15 3397 0700", email: "fbo@catarinaairport.com.br",
    frequency: "120.350 MHz", address: "Rod. Velho do Catanduva s/n, São Roque, SP, Brazil", verified: true,
  },

  // ─── ASIA & INDIAN OCEAN ──────────────────────────
  {
    code: "HND", icao: "RJTT", airport: "Tokyo Haneda Airport – VIP Terminal", city: "Tokyo", country: "Japan", region: "asia",
    handler: "JAS / Universal Aviation Haneda VIP", phone: "+81 3 5757 8111", email: "haneda.vip@jas.co.jp",
    frequency: "121.650 MHz", address: "2-6-5 Hanedakuko, Ota-ku, Tokyo 144-0041, Japan", verified: true,
  },
  {
    code: "XSP", icao: "WSSL", airport: "Singapore Seletar Airport", city: "Singapore", country: "Singapore", region: "asia",
    handler: "Jet Aviation Singapore / Hawker Pacific Seletar", phone: "+65 6481 7208", email: "seletar@jetaviation.com",
    frequency: "118.700 MHz", address: "7 Seletar Aerospace Lane, Singapore 797557", verified: true,
  },
  {
    code: "HKG", icao: "VHHH", airport: "Hong Kong International Airport – Business Aviation", city: "Hong Kong", country: "China SAR", region: "asia",
    handler: "Haeco Business Aviation / Metrojet HKG", phone: "+852 2261 9500", email: "bizav@haeco.com",
    frequency: "129.900 MHz", address: "Cathay City, HKIA, Lantau, Hong Kong", verified: true,
  },
  {
    code: "MLE", icao: "VRMM", airport: "Velana International Airport – CIP Terminal", city: "Malé", country: "Maldives", region: "asia",
    handler: "Maldives Airports Company – CIP Executive Terminal", phone: "+960 332 2211", email: "cip@macl.aero",
    frequency: "118.100 MHz", address: "Velana International Airport, Hulhule, Maldives", verified: true,
  },
  {
    code: "BKK", icao: "VTBD", airport: "Don Mueang International Airport – VIP", city: "Bangkok", country: "Thailand", region: "asia",
    handler: "Bangkok Aviation Center / Sahakol Executive", phone: "+66 2 535 1111", email: "vip@donmueang.airport.th",
    frequency: "119.600 MHz", address: "222 Vibhavadi Rangsit Rd, Don Mueang, Bangkok 10210, Thailand", verified: true,
  },

  // ─── AFRICA ───────────────────────────────────────
  {
    code: "CPT", icao: "FACT", airport: "Cape Town International Airport – VIP", city: "Cape Town", country: "South Africa", region: "africa",
    handler: "Signature Aviation / ExecuJet Cape Town", phone: "+27 21 937 1200", email: "cpt@execujet.com",
    frequency: "118.100 MHz", address: "Cape Town International Airport, 7490 Cape Town, South Africa", verified: true,
  },
  {
    code: "CAI", icao: "HECA", airport: "Cairo International Airport – VIP Terminal 3", city: "Cairo", country: "Egypt", region: "africa",
    handler: "Nile Air Executive / Cairo VIP Aviation Services", phone: "+20 2 2265 5000", email: "vip@cairoairport.com",
    frequency: "120.100 MHz", address: "Cairo International Airport, Terminal 3, Cairo 11776, Egypt", verified: true,
  },
  {
    code: "MRU", icao: "FIMP", airport: "Sir Seewoosagur Ramgoolam International", city: "Mauritius", country: "Mauritius", region: "africa",
    handler: "Airports of Mauritius / Maurice Executive VIP", phone: "+230 603 3030", email: "vip@atol.mu",
    frequency: "118.100 MHz", address: "Sir SSR Airport, Plaine Magnien, Mauritius", verified: true,
  },
];

const regions = [
  { id: "all", label: "All Regions" },
  { id: "europe", label: "Europe & Alps" },
  { id: "americas", label: "The Americas" },
  { id: "middle-east", label: "Middle East" },
  { id: "asia", label: "Asia & Pacific" },
  { id: "africa", label: "Africa & Indian Ocean" },
];

export default function FBODirectoryPage() {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("all");
  const [showRestrictedOnly, setShowRestrictedOnly] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return fboDirectory.filter((fbo) => {
      const matchesRegion = region === "all" || fbo.region === region;
      const matchesRestricted = !showRestrictedOnly || fbo.restricted;
      const q = search.toLowerCase().trim();
      const matchesSearch =
        !q ||
        fbo.code.toLowerCase().includes(q) ||
        (fbo.icao || "").toLowerCase().includes(q) ||
        fbo.airport.toLowerCase().includes(q) ||
        fbo.city.toLowerCase().includes(q) ||
        fbo.country.toLowerCase().includes(q) ||
        fbo.handler.toLowerCase().includes(q);
      return matchesRegion && matchesRestricted && matchesSearch;
    });
  }, [search, region, showRestrictedOnly]);

  const copyToClipboard = (text: string, code: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Header */}
      <section className="bg-[#0F1420] pt-14 pb-16 md:pt-24 md:pb-28 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#C9A052] hover:text-[#E8D5A3] mb-8 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Orbelo
          </Link>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#C9A052] text-xs font-semibold uppercase tracking-wider mb-6">
            <Building2 className="w-3.5 h-3.5" />
            <span>Global FBO Network</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 max-w-4xl leading-tight">
            Global FBO & Handler Directory
          </h1>
          <p className="text-base md:text-lg text-gray-300 font-body font-light leading-relaxed max-w-3xl">
            Orbelo's operational FBO reference covering {fboDirectory.length}+ audited fixed-base operators worldwide. Each entry includes direct handler contacts, VHF frequency, address, and special operational notices.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
            {[
              { label: "FBO Handlers Listed", value: `${fboDirectory.length}+` },
              { label: "Countries Covered", value: "28+" },
              { label: "Regions", value: "5" },
              { label: "Restricted Airfields", value: `${fboDirectory.filter(f => f.restricted).length}` },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/5 rounded-2xl p-4 border border-white/10">
                <span className="font-display text-2xl font-bold text-[#C9A052]">{stat.value}</span>
                <p className="text-xs text-gray-400 mt-1 font-body">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="bg-[#F5F2EC] border-b border-[#E8E5DF] px-6 md:px-12 lg:px-20 py-8 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto space-y-4">
          {/* Search Bar */}
          <div className="relative max-w-2xl">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by IATA code, ICAO, airport, city, country or handler..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white rounded-xl border border-[#E8E5DF] text-sm text-[#0F1420] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C9A052]/30 focus:border-[#C9A052]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Region Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {regions.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setRegion(r.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    region === r.id
                      ? "bg-[#0F1420] text-white ring-2 ring-[#C9A052]/40"
                      : "bg-white border border-[#E8E5DF] text-gray-600 hover:border-gray-400"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            {/* Restricted Toggle */}
            <label className="flex items-center gap-2 ml-auto cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showRestrictedOnly}
                onChange={(e) => setShowRestrictedOnly(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-[#C9A052] accent-[#C9A052]"
              />
              <span className="text-xs font-semibold text-[#0F1420]">
                Special Operational Fields Only
              </span>
            </label>
          </div>

          <div className="text-xs text-gray-500 font-body">
            Showing <strong className="text-[#0F1420]">{filtered.length}</strong> of{" "}
            <strong className="text-[#0F1420]">{fboDirectory.length}</strong> handlers
          </div>
        </div>
      </section>

      {/* FBO Grid */}
      <section className="px-6 md:px-12 lg:px-20 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          {filtered.length === 0 ? (
            <div className="py-20 text-center bg-[#F5F2EC]/60 rounded-3xl border border-[#E8E5DF] p-10 space-y-4">
              <Search className="w-8 h-8 text-[#C9A052] mx-auto opacity-40" />
              <h3 className="font-display text-xl font-bold text-[#0F1420]">No FBOs matched</h3>
              <p className="text-sm text-gray-500 max-w-md mx-auto">
                Try a broader search term or reset filters.
              </p>
              <button
                onClick={() => { setSearch(""); setRegion("all"); setShowRestrictedOnly(false); }}
                className="btn-outline-dark text-xs px-6 py-2.5 mt-2"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((fbo) => (
                <div
                  key={`${fbo.code}-${fbo.city}`}
                  className={`bg-white rounded-3xl border p-6 space-y-4 transition-all hover:shadow-lg ${
                    fbo.restricted
                      ? "border-amber-200 hover:border-amber-300"
                      : "border-[#E8E5DF] hover:border-[#C9A052]/40"
                  }`}
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="font-display text-xl font-bold text-[#0F1420]">
                          {fbo.code}
                        </span>
                        {fbo.icao && (
                          <span className="text-[11px] font-mono text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md">
                            {fbo.icao}
                          </span>
                        )}
                        {fbo.verified && (
                          <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                            <CheckCircle2 className="w-3 h-3" />
                            Verified
                          </span>
                        )}
                        {fbo.restricted && (
                          <span className="flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                            <AlertTriangle className="w-3 h-3" />
                            Special Ops
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-semibold text-[#0F1420] leading-snug">
                        {fbo.airport}
                      </p>
                      <p className="text-[11px] text-gray-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-[#C9A052]" />
                        {fbo.city}, {fbo.country}
                      </p>
                    </div>

                    <button
                      onClick={() => copyToClipboard(`${fbo.code} – ${fbo.handler}\n${fbo.phone}\n${fbo.email}`, fbo.code)}
                      title="Copy handler contact details"
                      className="p-2 rounded-xl bg-[#F5F2EC] hover:bg-[#C9A052]/20 text-gray-400 hover:text-[#C9A052] transition-colors flex-shrink-0"
                    >
                      {copiedCode === fbo.code ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* Handler Name */}
                  <div className="flex items-start gap-2 pt-3 border-t border-[#E8E5DF]/60">
                    <Plane className="w-3.5 h-3.5 text-[#C9A052] flex-shrink-0 mt-0.5" />
                    <p className="text-xs font-semibold text-[#0F1420] leading-snug">
                      {fbo.handler}
                    </p>
                  </div>

                  {/* Contact Details */}
                  <div className="space-y-2">
                    <a
                      href={`tel:${fbo.phone.replace(/\s/g, "")}`}
                      className="flex items-center gap-2.5 text-xs text-gray-700 hover:text-[#C9A052] transition-colors group"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#C9A052] flex-shrink-0" />
                      <span className="font-mono group-hover:underline">{fbo.phone}</span>
                    </a>
                    <a
                      href={`mailto:${fbo.email}`}
                      className="flex items-center gap-2.5 text-xs text-gray-700 hover:text-[#C9A052] transition-colors group truncate"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#C9A052] flex-shrink-0" />
                      <span className="group-hover:underline truncate">{fbo.email}</span>
                    </a>
                    {fbo.frequency && (
                      <div className="flex items-center gap-2.5 text-xs text-gray-600">
                        <Radio className="w-3.5 h-3.5 text-[#C9A052] flex-shrink-0" />
                        <span className="font-mono">{fbo.frequency}</span>
                      </div>
                    )}
                    <div className="flex items-start gap-2.5 text-xs text-gray-500">
                      <Globe2 className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 mt-0.5" />
                      <span className="leading-snug">{fbo.address}</span>
                    </div>
                  </div>

                  {/* Special Ops Warning */}
                  {fbo.restricted && fbo.restrictedNote && (
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 flex items-start gap-2">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <p className="text-[11px] text-amber-800 leading-snug font-medium">
                        {fbo.restrictedNote}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bottom Notice */}
      <section className="bg-[#F5F2EC] border-t border-[#E8E5DF] px-6 md:px-12 lg:px-20 py-16">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2 text-[#C9A052]">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wider">Orbelo Internal FBO Network</span>
            </div>
            <h3 className="font-display text-2xl font-bold text-[#0F1420]">
              All FBO contacts are managed internally by your Orbelo Flight Concierge.
            </h3>
            <p className="text-sm font-body text-[#555555] leading-relaxed">
              Vendor details displayed here are for Orbelo team reference only. No raw FBO or vendor contacts are shared with clients before or after a booking is confirmed. All coordination is handled seamlessly and discreetly by the Orbelo flight desk.
            </p>
          </div>
          <div className="flex flex-col gap-3 shrink-0">
            <Link
              href="/booking"
              className="btn-primary text-xs px-7 py-3.5 flex items-center gap-2 justify-center shadow-sm"
            >
              <Sparkles className="w-4 h-4" />
              Charter a flight
            </Link>
            <Link
              href="/destinations"
              className="btn-outline-dark text-xs px-7 py-3.5 flex items-center gap-2 justify-center"
            >
              <MapPin className="w-4 h-4" />
              Explore destinations
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
