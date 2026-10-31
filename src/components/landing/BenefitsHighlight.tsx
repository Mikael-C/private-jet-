"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  PawPrint,
  Clock,
  Headphones,
  ShieldCheck,
  UtensilsCrossed,
  Zap,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";

interface BenefitCard {
  id: string;
  icon: React.ElementType;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  features: string[];
  image: string;
  quote: string;
}

const benefitsData: BenefitCard[] = [
  {
    id: "pets",
    icon: PawPrint,
    title: "Pets Welcome In-Cabin",
    subtitle: "Unrestricted companion comfort",
    badge: "Pet Friendly Aviation",
    description:
      "Your pets travel directly alongside you in the climate-controlled executive cabin—never relegated to cargo holds or crated in transit. Our concierge handles all international pet passports, ISO microchip clearances, and veterinary permits.",
    features: [
      "Zero crate confinement during flight",
      "Dedicated organic pet catering & water service",
      "DEFRA / USDA import certification handling",
      "Seamless ramp-side border veterinary inspections",
    ],
    image:
      "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=900&auto=format&fit=crop&q=80",
    quote: "True luxury means never having to leave your family companions behind.",
  },
  {
    id: "flexibility",
    icon: Clock,
    title: "Total Schedule Flexibility",
    subtitle: "Wheels up on your command",
    badge: "Zero Dwell Time",
    description:
      "Say farewell to rigid commercial airline timetables. Arrive at private FBO terminals just 15 minutes before wheels up, step directly from apron chauffeur to air-stairs, and adjust departure times with a single text to your flight director.",
    features: [
      "Direct apron drive-up ramp access",
      "No security lines, bag check, or crowded gates",
      "Flight time adjustments accommodated dynamically",
      "Access to 5,000+ regional airfields closer to your door",
    ],
    image:
      "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=900&auto=format&fit=crop&q=80",
    quote: "Your time is irreplaceable. We ensure not a single minute is squandered.",
  },
  {
    id: "concierge",
    icon: Headphones,
    title: "24/7 Dedicated Flight Concierge",
    subtitle: "A personal flight director for every leg",
    badge: "White-Glove Support",
    description:
      "You are assigned a senior aviation specialist who oversees your mission end-to-end. From obtaining landing slots at high-demand alpine altiports to coordinating discreet tarmac transfers, every detail is managed flawlessly.",
    features: [
      "Single point of contact from inquiry to touchdown",
      "Real-time flight tracking & weather dispatch updates",
      "Seamless multi-leg journey management",
      "Direct coordination with private FBO general managers",
    ],
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=900&auto=format&fit=crop&q=80",
    quote: "Anticipating needs before they are spoken is the essence of Orbelo service.",
  },
  {
    id: "privacy",
    icon: ShieldCheck,
    title: "Absolute Discretion & Privacy",
    subtitle: "Encrypted manifests & discreet coordination",
    badge: "Confidentiality Assured",
    description:
      "Privacy is paramount. We implement strict non-disclosure safeguards, encrypted passenger manifests, and private FBO VIP suites. All ground chauffeur arrangements and floral styling are orchestrated discreetly under Orbelo flight accounts.",
    features: [
      "Encrypted passenger manifests and anonymized callsigns",
      "Private VIP lounges with confidential customs clearance",
      "Discreet billing with no exposed third-party vendor logs",
      "Vetted flight crews trained in high-profile client protocols",
    ],
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&auto=format&fit=crop&q=80",
    quote: "Discretion is not merely a courtesy—it is the foundation of our reputation.",
  },
  {
    id: "bespoke",
    icon: UtensilsCrossed,
    title: "Bespoke Dining & Cabin Styling",
    subtitle: "Michelin-partnered high-altitude gastronomy",
    badge: "Culinary Excellence",
    description:
      "Savor multi-course meals prepared by renowned regional chefs, complemented by sommelier-curated grand cru vintages. Request personalized floral installations, favorite espresso roasts, or bespoke cabin bedding tailored to your exact taste.",
    features: [
      "Custom menus sourced from top local culinary partners",
      "Temperature-controlled cellars and crystal glassware",
      "Hypoallergenic cashmere throws & bespoke amenities",
      "High-speed Ka-band satellite streaming throughout",
    ],
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&auto=format&fit=crop&q=80",
    quote: "Fine dining that defies altitude and exceeds five-star expectations.",
  },
  {
    id: "dispatch",
    icon: Zap,
    title: "Rapid Dispatch & Last-Minute Wheels Up",
    subtitle: "Airborne in as little as 2 hours",
    badge: "Global Fleet Network",
    description:
      "When business emergencies or sudden opportunities arise, Orbelo mobilizes within minutes. Our audited operator network across North America, Europe, the Middle East, and Asia ensures aircraft readiness on short notice.",
    features: [
      "2-hour urgent departure capability",
      "Network of 7,000+ audited turboprops, jets & VIP airliners",
      "Automated route feasibility & slot clearance checks",
      "Live crew duty-time optimization for zero delay",
    ],
    image:
      "https://images.unsplash.com/photo-1517999144091-3d9dca6d1e43?w=900&auto=format&fit=crop&q=80",
    quote: "The world moves fast. Orbelo ensures you are always ahead of the curve.",
  },
];

export default function BenefitsHighlight() {
  const [activeTab, setActiveTab] = useState(0);
  const current = benefitsData[activeTab];
  const Icon = current.icon;

  return (
    <section className="bg-white py-24 md:py-32 px-6 md:px-12 lg:px-20 border-b border-[#E8E5DF] overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-[#E8E5DF]">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F5F2EC] border border-[#E8E5DF] text-[#C9A052] text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>The Orbelo Privilege</span>
            </div>
            <h2 className="heading-lg font-display text-[#0F1420]">
              Every advantage, designed around your lifestyle.
            </h2>
          </div>
          <p className="text-sm font-body text-[#555555] max-w-md leading-relaxed">
            From seamless pet travel in the executive cabin to uncompromised privacy and rapid dispatch, private charter with Orbelo redefines modern air travel.
          </p>
        </div>

        {/* Interactive Benefits Tab Navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {benefitsData.map((item, idx) => {
            const ItemIcon = item.icon;
            const isActive = activeTab === idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={`p-4 rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between gap-3 ${
                  isActive
                    ? "bg-[#0F1420] text-white border-[#0F1420] shadow-md ring-2 ring-[#C9A052]/40"
                    : "bg-[#F5F2EC]/60 hover:bg-[#F5F2EC] text-[#0F1420] border-[#E8E5DF]"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                    isActive ? "bg-[#C9A052] text-[#0F1420]" : "bg-white text-[#C9A052] border border-[#E8E5DF]"
                  }`}
                >
                  <ItemIcon className="w-4 h-4" />
                </div>
                <div>
                  <span
                    className={`text-[10px] uppercase font-bold tracking-wider block mb-0.5 ${
                      isActive ? "text-[#C9A052]" : "text-[#888888]"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="font-display text-xs font-bold leading-tight block">
                    {item.title.split(" ")[0]} {item.title.split(" ")[1] || ""}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Benefit Spotlight Showcase */}
        <div className="bg-[#F5F2EC] rounded-3xl border border-[#E8E5DF] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm">
          {/* Left Column: Details & Key Features */}
          <div className="lg:col-span-7 p-8 sm:p-12 md:p-16 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-[#C9A052]/15 text-[#9A7A35] border border-[#C9A052]/30">
                  {current.badge}
                </span>
                <span className="text-xs text-[#888888] font-medium">
                  Benefit 0{activeTab + 1} of 06
                </span>
              </div>

              <div>
                <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#0F1420] mb-2">
                  {current.title}
                </h3>
                <p className="font-display text-lg text-[#C9A052] italic font-medium">
                  {current.subtitle}
                </p>
              </div>

              <p className="text-sm sm:text-base font-body text-[#444444] leading-relaxed max-w-xl">
                {current.description}
              </p>

              {/* Bullet Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4 border-t border-[#E8E5DF]">
                {current.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A052] flex-shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-body text-[#0F1420] font-medium leading-snug">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quote & CTA */}
            <div className="pt-6 border-t border-[#E8E5DF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#666666] italic max-w-sm">
                &ldquo;{current.quote}&rdquo;
              </p>
              <Link
                href="/booking"
                className="btn-primary text-xs px-6 py-3 flex items-center justify-center gap-2 self-start sm:self-auto shadow-sm hover:shadow"
              >
                <span>Charter a flight</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Visual Imagery */}
          <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-full bg-[#0F1420]">
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover transition-opacity duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F1420]/80 via-transparent to-black/20" />
            <div className="absolute bottom-6 left-6 right-6 bg-[#0F1420]/85 backdrop-blur-md p-5 rounded-2xl border border-white/10 shadow-lg text-white">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-7 h-7 rounded-lg bg-[#C9A052] text-[#0F1420] flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-xs font-display font-semibold tracking-wide uppercase text-[#E8D5A3]">
                  Orbelo Guarantee
                </span>
              </div>
              <p className="text-xs text-gray-300 font-body leading-relaxed">
                Elevated private aviation, defined by you. Every detail is vetted and approved before your journey begins.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
