"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Clock,
  MapPin,
  ArrowUpRight,
  MessageCircle,
  Sparkles,
  Plane,
  Building2,
  Search,
} from "lucide-react";
import {
  destinations,
  destinationRegions,
  destinationCategories,
  Destination,
} from "@/data/destinations";

export default function DestinationsPage() {
  const [activeRegion, setActiveRegion] = useState<string>("all");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredDestinations = destinations.filter((dest: Destination) => {
    const matchesRegion = activeRegion === "all" || dest.region === activeRegion;
    const matchesCategory =
      activeCategory === "all" || dest.category === activeCategory;
    const matchesSearch =
      !searchQuery.trim() ||
      dest.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.airport.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.highlights.some((h) =>
        h.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesRegion && matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Top Hero */}
      <section className="bg-[#F5F2EC] pt-14 pb-16 md:pt-24 md:pb-28 px-6 md:px-12 lg:px-20 border-b border-[#E8E5DF]">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E8E5DF] text-[#C9A052] text-xs font-semibold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Worldwide Private Aviation Network</span>
            </div>
            <h1 className="heading-xl text-[#0F1420] max-w-4xl mb-4">
              A world closer than you think.
            </h1>
            <p className="text-lg md:text-xl text-gray-700 max-w-3xl font-body font-light leading-relaxed">
              Private aviation doesn&apos;t follow fixed commercial schedules. With Orbelo, your aircraft operates directly into over 5,000 executive airfields worldwide—connecting global financial capitals, alpine valleys, and secluded private islands.
            </p>
          </div>

          {/* Search & Filter Controls */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E5DF] shadow-sm space-y-6">
            {/* Search Input Bar */}
            <div className="relative max-w-xl">
              <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by city, airport, country, or event (e.g. Monaco, Aspen, WEF)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-[#F5F2EC]/60 rounded-xl border border-[#E8E5DF] text-sm text-[#0F1420] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C9A052]/30 focus:border-[#C9A052]"
              />
            </div>

            {/* Region Filter Pills */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block">
                Filter by Region:
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                {destinationRegions.map((region) => {
                  const isActive = activeRegion === region.id;
                  return (
                    <button
                      key={region.id}
                      onClick={() => setActiveRegion(region.id)}
                      className={`px-4 py-2 rounded-full text-xs font-body font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-[#0F1420] text-white shadow-sm ring-2 ring-[#C9A052]/40"
                          : "bg-[#F5F2EC]/70 hover:bg-[#F5F2EC] text-gray-700 border border-[#E8E5DF]"
                      }`}
                    >
                      {region.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="space-y-2 pt-4 border-t border-[#E8E5DF]/60">
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block">
                Destination Style:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {destinationCategories.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-body font-medium transition-colors ${
                        isActive
                          ? "bg-[#C9A052] text-[#0F1420] font-semibold"
                          : "bg-gray-100 hover:bg-gray-200 text-gray-600"
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Destination Grid Section */}
      <section className="py-20 md:py-28 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-4 border-b border-gray-100">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#0F1420] font-bold font-body">
                Showing {filteredDestinations.length} Hubs Worldwide
              </span>
              <p className="text-xs text-gray-500 font-body mt-0.5">
                Executive FBO handlers and category-recommended aircraft shown for each location
              </p>
            </div>
            <Link
              href="/fbo-directory"
              className="text-xs font-semibold text-[#C9A052] hover:text-[#9A7A35] flex items-center gap-1.5 underline"
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Explore full 140+ FBO Directory</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map((dest: Destination) => (
              <div
                key={dest.id}
                className="bg-white rounded-3xl border border-[#E8E5DF] overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-xl hover:border-[#C9A052]/50"
              >
                {/* Image Card with Bottom Overlay */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                  <img
                    src={dest.image}
                    alt={dest.city}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Category Pill on Top */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#0F1420]/80 backdrop-blur-md text-[#E8D5A3] border border-white/10">
                      {dest.categoryLabel}
                    </span>
                  </div>

                  {/* Gradient Overlay for City text */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1420]/95 via-[#0F1420]/30 to-transparent flex flex-col justify-end p-6">
                    <span className="text-[11px] font-semibold text-[#C9A052] uppercase tracking-wider font-body mb-0.5">
                      {dest.regionLabel} • {dest.country}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                      {dest.city}
                    </h3>
                  </div>
                </div>

                {/* Below Image Content */}
                <div className="p-6 md:p-7 flex flex-col flex-1 space-y-5 justify-between">
                  <div className="space-y-3">
                    <p className="font-display text-base font-semibold text-[#0F1420] leading-snug">
                      {dest.tagline}
                    </p>
                    <p className="text-xs text-gray-600 font-body leading-relaxed">
                      {dest.description}
                    </p>

                    {/* Flight time & Airport details */}
                    <div className="space-y-2 py-3 px-3.5 bg-[#F5F2EC]/80 rounded-2xl border border-[#E8E5DF] text-xs font-body text-gray-700">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#C9A052] shrink-0" />
                        <span className="font-semibold text-[#0F1420]">
                          {dest.flightTime}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="w-3.5 h-3.5 text-[#C9A052] shrink-0" />
                        <span className="truncate">{dest.airport}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 pt-1 border-t border-[#E8E5DF]/70">
                        <Plane className="w-3.5 h-3.5 text-[#C9A052] shrink-0" />
                        <span className="truncate text-[11px]">
                          Best suited: <strong className="text-[#0F1420]">{dest.recommendedAircraft}</strong>
                        </span>
                      </div>
                    </div>

                    {/* Highlights Badges */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block">
                        Popular Itinerary Focus:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {dest.popularFor.map((item, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-[#F5F2EC] text-[#0F1420] border border-[#E8E5DF]/70"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <div className="pt-2">
                    <Link
                      href={`/booking?to=${encodeURIComponent(dest.airport)}`}
                      className="btn-primary w-full justify-center group/btn text-xs py-3.5 shadow-sm"
                    >
                      <span>Charter to {dest.city}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredDestinations.length === 0 && (
            <div className="py-20 text-center bg-[#F5F2EC]/60 rounded-3xl border border-[#E8E5DF] p-10 space-y-4">
              <MapPin className="w-8 h-8 text-[#C9A052] mx-auto opacity-60" />
              <h3 className="font-display text-xl font-bold text-[#0F1420]">
                No destinations matched your criteria
              </h3>
              <p className="text-sm text-gray-500 max-w-md mx-auto">
                Orbelo provides charter access to over 5,000 airfields globally. Contact our flight desk to arrange a direct flight anywhere in the world.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveRegion("all");
                  setActiveCategory("all");
                  setSearchQuery("");
                }}
                className="btn-outline-dark text-xs px-6 py-2.5 mt-2"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Bottom Banner Section */}
      <section className="bg-[#0F1420] text-white py-20 md:py-28 px-6 md:px-12 lg:px-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#C9A052] text-xs font-medium uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Worldwide Charter Network</span>
            </div>
            <h2 className="heading-lg text-white">
              Don&apos;t see your destination?
            </h2>
            <p className="text-base md:text-lg text-gray-300 font-body font-light leading-relaxed">
              We fly anywhere with a certified runway or helipad. Share your custom itinerary with our 24/7 flight concierge, and we will mobilize the ideal aircraft and crew.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(new Event("open-concierge-chat"));
                }
              }}
              className="btn-primary flex items-center gap-2 text-xs px-8 py-4 font-semibold cursor-pointer shadow-md"
            >
              <MessageCircle className="w-4 h-4 text-[#0F1420]" />
              <span>Send us your itinerary</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <Link
              href="/booking"
              className="btn-outline flex items-center gap-2 text-xs px-8 py-4"
            >
              Instant charter search
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
