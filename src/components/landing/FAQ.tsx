"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowUpRight, MessageCircle, Plane } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQItem[] = [
  // ─── BOOKING & PROCESS ────────────────────────────
  {
    category: "Booking & Process",
    question: "How do I charter a private jet with Orbelo?",
    answer:
      "The process is straightforward. Enter your origin, destination, travel dates, and passenger count through our booking search. We'll present matching aircraft categories with illustrative pricing. Once you select a category, you proceed through passenger details, optional services, and review — then our flight concierge confirms availability and pricing within 2 hours of your request.",
  },
  {
    category: "Booking & Process",
    question: "How far in advance do I need to book?",
    answer:
      "Orbelo can arrange urgent charters with wheels up in as little as 2 hours for qualified short-range missions. For transatlantic or ultra-long-range routes, 24–48 hours is recommended to secure optimal aircraft and crew. For peak periods such as Monaco Grand Prix, Cannes Film Festival, or the World Economic Forum, we strongly recommend booking 4–8 weeks in advance as private jet availability in destination clusters becomes extremely limited.",
  },
  {
    category: "Booking & Process",
    question: "Can I modify or change my flight itinerary after booking?",
    answer:
      "Yes. Departure time adjustments of up to 3 hours on the same day are complimentary subject to crew duty time and slot availability. Route modifications, passenger changes, or date reschedules are accommodated through your dedicated flight concierge. Material route changes (new destination, significant date shifts) may incur repositioning fees, which will be communicated transparently before any change is confirmed.",
  },
  {
    category: "Booking & Process",
    question: "What happens if my flight is delayed by weather or technical issues?",
    answer:
      "Your safety is our absolute priority. In the event of weather-related delays, our flight desk monitors conditions in real time and will pro-actively offer alternative departure windows, alternate airports, or an immediate substitute aircraft at no additional cost. If a technical issue grounds an aircraft, we activate our emergency aircraft network to source a like-for-like replacement and, if not possible within 4 hours, issue a 100% full charter refund.",
  },

  // ─── PRICING & PAYMENT ────────────────────────────
  {
    category: "Pricing & Payment",
    question: "How is private jet charter priced?",
    answer:
      "Charter pricing is all-inclusive by the aircraft category — you pay for the whole jet, not per seat. Illustrative prices are based on the specific route, aircraft type, positioning (empty leg availability), and market demand. Standard fees include the flight charter rate, FBO handling ($1,200 per leg), and international taxes and navigation fees ($800 per leg). Optional bespoke services such as gourmet catering, ground chauffeur, and floral arrangements are itemized separately in USD.",
  },
  {
    category: "Pricing & Payment",
    question: "What payment methods do you accept?",
    answer:
      "Orbelo accepts international bank wire transfers (SWIFT/IBAN), all major credit and debit cards (Visa, Mastercard, Amex), and discreet cryptocurrency settlement (BTC/USDC) for privacy-conscious clients. A non-refundable $500 flight concierge connection deposit is collected at booking to activate your flight concierge assignment. The remaining balance is settled 72 hours before departure or at confirmation for last-minute charters.",
  },
  {
    category: "Pricing & Payment",
    question: "What is your cancellation and refund policy?",
    answer:
      "100% full charter refund is issued for cancellations 7+ days before departure (less the $500 concierge connection deposit). Between 72 hours and 7 days: 80% refund or 100% flight credit valid for 12 months. Between 24 and 72 hours: 50% refund. Inside 24 hours or no-show: no refund. All refunds are processed within 7 business days to the original payment method.",
  },

  // ─── PETS & SPECIAL CARGO ─────────────────────────
  {
    category: "Pets & Special Cargo",
    question: "Can I bring my pets on board the aircraft?",
    answer:
      "Absolutely. Your pets travel in the executive cabin alongside you — never in a cargo hold or a crate below deck. We handle all international pet travel documentation including ISO 15-digit microchip verification, International Pet Passport validation, rabies vaccination currency, and breed-specific import permits. Required documentation must be uploaded through our booking portal at least 72 hours before departure for international pet travel.",
  },
  {
    category: "Pets & Special Cargo",
    question: "Are there restrictions on luggage and baggage weight?",
    answer:
      "Private aviation allows significantly more flexibility than commercial airlines, but performance-critical runways (alpine altiports, short-field airstrips) require accurate weight declarations. For each passenger, we request an estimated luggage weight declaration. Maximum cabin baggage clearance varies by aircraft category — from approximately 0.5m³ per passenger on light jets to 1.5m³ on long-range heavies. Outsized sporting equipment (ski bags, golf clubs, surfboards) must be declared 48 hours in advance for hold compartment planning.",
  },
  {
    category: "Pets & Special Cargo",
    question: "Can I travel with sporting firearms or hunting equipment?",
    answer:
      "Yes, licensed sporting and hunting firearms are permitted. They must be declared at minimum 48 hours prior to departure, completely unloaded in FAA/IATA-compliant locked hard-sided cases, with ammunition locked separately (maximum 5kg/11lbs per IATA dangerous goods regulations). All licenses, permits, and destination country import authorizations are verified by your flight concierge and the FBO security team before any weapons are permitted airside.",
  },

  // ─── SPECIAL AIRFIELDS ────────────────────────────
  {
    category: "Special Airfields & Operations",
    question: "Can you fly to Courchevel Altiport in the French Alps?",
    answer:
      "Yes, Orbelo has specialist capability for Category C airfields including Courchevel Altiport (LFLJ). Courchevel features a 537-metre uphill-sloping runway at an 18.5% gradient, requiring strict Category C Captain certification. All Orbelo missions to Courchevel are exclusively operated by qualified Category C crews and coordinated with prior landing slot clearance through Courchevel Altiport Authority. Passengers are advised that weight limitations and weather minima may restrict the aircraft type available.",
  },
  {
    category: "Special Airfields & Operations",
    question: "How do private FBO terminals work?",
    answer:
      "An FBO (Fixed-Base Operator) is a dedicated private aviation terminal completely separate from commercial airline terminals. At an FBO, you arrive by private chauffeur directly onto the apron. There are no public security queues — you proceed through a discreet private security screening, relax in a VIP lounge, and walk or drive directly to your aircraft steps. Check-in time at most FBOs is just 15 minutes before departure. Orbelo's global FBO network covers 140+ audited private terminals worldwide.",
  },

  // ─── PRIVACY & CONCIERGE ──────────────────────────
  {
    category: "Privacy & Concierge",
    question: "How does Orbelo protect passenger privacy?",
    answer:
      "Privacy is fundamental to how Orbelo operates. Passenger manifests are encrypted and shared only with the operating Captain and immigration authorities where legally required. Our private FBOs feature discrete VIP customs and immigration suites. Billing appears as Orbelo Aviation Ltd — no third-party vendor names are visible on client statements. All ground arrangements, catering, and floral styling are coordinated under Orbelo flight accounts, ensuring no external vendor has direct client contact information.",
  },
  {
    category: "Privacy & Concierge",
    question: "What does the Orbelo flight concierge handle?",
    answer:
      "Your dedicated Orbelo flight concierge is your single point of contact from initial inquiry to post-flight follow-up. They manage: aircraft sourcing, crew briefings, FBO slot coordination, customs and immigration pre-clearance, bespoke catering orders, ground chauffeur scheduling, floral and cabin styling, special cargo clearance, pet documentation coordination, and real-time delay notifications. All ground vendors and third-party arrangements are managed entirely through your concierge — clients never need to contact hotels, caterers, or FBOs directly.",
  },
  {
    category: "Privacy & Concierge",
    question: "Can you arrange ground transport, catering, and in-flight entertainment?",
    answer:
      "Yes — all bespoke ground and in-flight services are arranged by your Orbelo concierge. Ground services include armored chauffeur vehicles, hotel suite pre-check-in coordination, yacht-to-aircraft transfers, and VIP apron meet-and-greet protocols. In-flight services include custom multi-course menus sourced from local Michelin-partner chefs, sommelier-selected wine and Champagne, bespoke cabin bedding and amenity kits, live satellite Wi-Fi streaming, and in-cabin entertainment systems.",
  },

  // ─── AIRCRAFT & FLEET ─────────────────────────────
  {
    category: "Aircraft & Fleet",
    question: "Which aircraft categories does Orbelo offer?",
    answer:
      "Orbelo operates across nine aircraft categories to match every mission: Turboprop (regional island hops), Very Light Jet (short European city pairs), Light Jet (short to mid-range), Super Light Jet, Midsize Jet (up to 8 passengers, 4–5h range), Super Midsize Jet (intercontinental capable), Heavy Jet (long-haul, up to 12 passengers), Ultra Long Range Jet (non-stop New York–London, up to 19 passengers), and VIP Airliners (large-group charters). Our fleet modal shows multi-angle photos, lavatory specs, galley facilities, and seat configurations for each category.",
  },
  {
    category: "Aircraft & Fleet",
    question: "Are the aircraft and crews certified and audited?",
    answer:
      "All aircraft operated through the Orbelo network hold valid EASA/FAA Air Operator Certificates (AOC), with full IOSA or ISBAO safety audit compliance. Every Captain holds current type ratings, recent mountain or performance approach endorsements where applicable, and is verified against the global Air Safety Institute database. Cabins are insured for passenger liability with Lloyd's of London underwriting. We operate exclusively with audited Part 135 and Part 91K operators — no unlicensed brokers or grey-market operators are used.",
  },
];

const categories = [
  "All",
  "Booking & Process",
  "Pricing & Payment",
  "Pets & Special Cargo",
  "Special Airfields & Operations",
  "Privacy & Concierge",
  "Aircraft & Fleet",
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredFaqs =
    activeCategory === "All"
      ? faqs
      : faqs.filter((f) => f.category === activeCategory);

  const toggleIndex = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="bg-[#F5F2EC] py-20 md:py-28 px-6 md:px-12 lg:px-20 border-b border-[#E8E5DF]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="section-label">FAQ</div>
            <h2 className="heading-lg font-display text-[#0F1420] leading-tight">
              Common questions answered.
            </h2>
            <p className="text-sm font-body text-gray-600 leading-relaxed">
              Everything you need to know about booking, pricing, pets, special airfields, privacy, and the Orbelo fleet.
            </p>

            {/* Category Filter */}
            <div className="space-y-2 pt-4 border-t border-[#E0DAD0]/60">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-3">
                Browse by topic:
              </p>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setOpenIndex(null);
                  }}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    activeCategory === cat
                      ? "bg-[#0F1420] text-white"
                      : "bg-white hover:bg-[#E8E5DF] text-[#0F1420] border border-[#E8E5DF]"
                  }`}
                >
                  {cat}
                  {activeCategory === cat && (
                    <span className="ml-2 text-[#C9A052]">—</span>
                  )}
                </button>
              ))}
            </div>

            {/* Contact CTA */}
            <div className="mt-6 bg-[#0F1420] rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-[#C9A052]">
                <Plane className="w-4 h-4" />
                <span className="text-[11px] font-bold uppercase tracking-wider">Still have questions?</span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                Our flight concierge team is available 24/7 for any charter inquiry.
              </p>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (typeof window !== "undefined") {
                      window.dispatchEvent(new Event("open-concierge-chat"));
                    }
                  }}
                  className="btn-primary text-xs px-5 py-3 flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Speak to concierge</span>
                </button>
                <Link
                  href="/booking"
                  className="btn-outline text-xs px-5 py-3 flex items-center justify-center gap-2"
                >
                  <ArrowUpRight className="w-4 h-4" />
                  <span>Start a charter</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column — Accordion */}
          <div className="lg:col-span-8 space-y-3">
            {filteredFaqs.length === 0 ? (
              <div className="py-10 text-center text-sm text-gray-500">
                No FAQs in this category yet.
              </div>
            ) : (
              filteredFaqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={idx}
                    className={`bg-white rounded-2xl border overflow-hidden transition-all duration-300 ${
                      isOpen
                        ? "border-[#C9A052]/40 shadow-sm"
                        : "border-[#E8E5DF] hover:border-[#C9A052]/30"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleIndex(idx)}
                      className="w-full flex items-center justify-between px-6 py-5 text-left gap-4 group"
                    >
                      <div className="flex-1 space-y-0.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A052] block">
                          {faq.category}
                        </span>
                        <span className="font-display text-sm sm:text-base font-semibold text-[#0F1420] group-hover:text-[#C9A052] transition-colors leading-snug">
                          {faq.question}
                        </span>
                      </div>
                      <div
                        className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                          isOpen
                            ? "bg-[#C9A052] text-[#0F1420]"
                            : "bg-[#F5F2EC] text-[#C9A052] group-hover:bg-[#C9A052]/20"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="w-3.5 h-3.5" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" />
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 border-t border-[#E8E5DF]/60">
                        <p className="text-sm font-body text-[#555555] leading-relaxed pt-4">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
