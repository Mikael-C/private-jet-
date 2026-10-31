"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Users, Compass, Maximize2 } from "lucide-react";
import { fleetData, Aircraft } from "@/data/fleet";
import AircraftModal from "@/components/ui/AircraftModal";

export default function FleetPreview() {
  const [modalAircraft, setModalAircraft] = useState<Aircraft | null>(null);

  const targetIds = ["citation-cj3-plus", "praetor-600", "gulfstream-g650er"];
  const featuredAircraft = targetIds
    .map((id) => fleetData.find((jet) => jet.id === id))
    .filter(Boolean) as Aircraft[];

  return (
    <section className="bg-white py-20 md:py-28 px-6 md:px-12 lg:px-20 border-b border-gray-100">
      <div className="max-w-7xl mx-auto">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="section-label">
              AIRCRAFT CATEGORIES
            </div>
            <h2 className="heading-lg font-display text-[#0F1420] mb-3">
              The right category. For your journey.
            </h2>
            <p className="text-gray-600 font-body text-base leading-relaxed">
              From nimble regional turboprops to transcontinental flagships, discover the aircraft category that fits your mission with detailed cabin amenities, seating, and lavatory specifications.
            </p>
          </div>

          <div>
            <Link
              href="/fleet"
              className="link-arrow text-[#0F1420] hover:text-[#C9A052] transition-colors inline-flex items-center gap-2 font-semibold text-sm group"
            >
              <span>View all aircraft categories</span>
              <ArrowUpRight className="w-4 h-4 text-[#C9A052] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* 3 Aircraft Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredAircraft.map((jet) => {
            if (!jet) return null;
            return (
              <div
                key={jet.id}
                className="card flex flex-col justify-between group border border-gray-100 bg-white hover:border-[#C9A052]/40 transition-all duration-300"
              >
                {/* Image Container */}
                <div>
                  <div
                    onClick={() => setModalAircraft(jet)}
                    className="relative h-64 overflow-hidden bg-gray-100 cursor-pointer"
                    title="Click to explore multi-angle photos & amenities"
                  >
                    <img
                      src={jet.imageExterior}
                      alt={jet.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-[#0F1420]/80 backdrop-blur-md text-[#C9A052] text-[10px] font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full border border-white/10">
                        {jet.categoryLabel}
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-3 bg-[#0F1420]/75 backdrop-blur-sm px-2.5 py-1 rounded-md text-[10px] text-white/90 font-medium flex items-center gap-1.5 opacity-90 group-hover:opacity-100">
                      <Maximize2 className="w-3 h-3 text-[#C9A052]" />
                      <span>Explore specs</span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 md:p-8">
                    <h3
                      onClick={() => setModalAircraft(jet)}
                      className="font-display text-2xl font-bold text-[#0F1420] mb-3 group-hover:text-[#C9A052] transition-colors cursor-pointer"
                    >
                      {jet.name}
                    </h3>

                    {/* Meta info */}
                    <div className="flex flex-wrap items-center gap-4 text-xs font-body text-gray-500 mb-4 pb-4 border-b border-gray-100">
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#C9A052]" />
                        <span>{jet.passengersLabel}</span>
                      </div>
                      <span className="text-gray-300">•</span>
                      <div className="flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5 text-[#C9A052]" />
                        <span>{jet.travelType}</span>
                      </div>
                    </div>

                    <p className="text-sm font-body text-gray-600 leading-relaxed mb-6">
                      {jet.tagline}
                    </p>
                  </div>
                </div>

                {/* Card Action */}
                <div className="px-6 md:px-8 pb-6 md:pb-8 pt-0 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setModalAircraft(jet)}
                    className="text-xs font-semibold text-[#0F1420] hover:text-[#C9A052] transition-colors inline-flex items-center gap-1.5"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-[#C9A052]" />
                    <span>View photos & specs</span>
                  </button>

                  <Link
                    href={`/booking/aircraft/${jet.id}`}
                    className="link-arrow font-semibold text-xs text-[#C9A052] hover:text-[#0F1420] transition-colors inline-flex items-center gap-1 group/link"
                  >
                    <span>Book</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Disclaimer */}
        <div className="mt-12 text-center">
          <p className="text-xs font-body text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Aircraft shown are representative charter options. Cabin configuration, passenger capacity, lavatory layout, and availability vary by aircraft and certified operator.
          </p>
        </div>
      </div>

      {/* Interactive Aircraft Specifications & Multi-Angle Modal */}
      <AircraftModal
        aircraft={modalAircraft}
        isOpen={!!modalAircraft}
        onClose={() => setModalAircraft(null)}
      />
    </section>
  );
}
