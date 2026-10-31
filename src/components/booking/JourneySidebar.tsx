"use client";

import React from "react";
import Link from "next/link";
import { Headphones, ArrowRight, MessageCircle, AlertTriangle, Plane } from "lucide-react";
import { useBooking } from "@/lib/bookingContext";
import { fleetData, Aircraft } from "@/data/fleet";
import { getAirportFBO, getAirportOperationalRequirements } from "@/data/airports";

export default function JourneySidebar() {
  const {
    booking,
    basePrice,
    handlingFeeTotal,
    taxesFeeTotal,
    servicesTotal,
    numLegs,
  } = useBooking();

  // Selected aircraft or fallback
  const selectedAircraft: Aircraft =
    fleetData.find((a) => a.id === booking.selectedAircraftId) ||
    fleetData.find((a) => a.id === "praetor-600") ||
    fleetData[0];

  // Pricing calculations
  const charterPrice =
    basePrice > 0 ? basePrice : selectedAircraft.illustrativeTrip.price || 20500;
  const handlingFee = handlingFeeTotal > 0 ? handlingFeeTotal : 1200;
  const taxesFee = taxesFeeTotal > 0 ? taxesFeeTotal : 800;
  const addedServices = booking.services.filter((s) => s.added);
  const journeyTotal = charterPrice + handlingFee + taxesFee + servicesTotal;

  // Format labels
  const fromCity = booking.from ? booking.from : "London Farnborough (FAB)";
  const toCity = booking.to ? booking.to : "Nice Côte d'Azur (NCE)";
  const departureDate = booking.departureDate || "18 Oct 2026";
  const departureTime = booking.departureTime || "10:00";
  const passengersLabel = `${booking.passengers} Adult${
    booking.passengers > 1 ? "s" : ""
  }`;
  const tripTypeLabel =
    booking.tripType === "round-trip"
      ? "Round trip"
      : booking.tripType === "multi-city"
      ? `Multi-city (${numLegs} legs)`
      : "One way";
  const flightDuration = selectedAircraft.illustrativeTrip.duration || "2h 00m";

  // Check for operationally restricted airports
  const isMultiCity = booking.tripType === "multi-city";
  const legsList = isMultiCity && booking.legs && booking.legs.length > 0
    ? booking.legs
    : [
        {
          id: "leg-single",
          from: fromCity,
          to: toCity,
          departureDate,
          departureTime,
          duration: flightDuration,
        },
      ];

  const hasSpecialAirport = legsList.some(
    (l) =>
      getAirportOperationalRequirements(l.from)?.isRestricted ||
      getAirportOperationalRequirements(l.to)?.isRestricted
  );

  return (
    <aside className="w-full lg:w-[380px] xl:w-[420px] flex-shrink-0">
      <div className="sticky top-28 space-y-5">
        {/* Main Journey Card */}
        <div className="bg-white rounded-2xl border border-[#E8E5DF] p-6 shadow-sm">
          {/* Header */}
          <div className="flex items-center justify-between pb-5 border-b border-[#E8E5DF]">
            <h3 className="font-display text-xl font-bold text-[#0F1420]">
              Journey summary
            </h3>
            <Link
              href="/booking/results"
              className="text-xs font-body font-semibold text-[#C9A052] hover:text-[#9A7A35] underline transition-colors"
            >
              Edit
            </Link>
          </div>

          {/* Aircraft Information */}
          <div className="py-4 border-b border-[#E8E5DF]">
            <div className="flex gap-4 items-center">
              <div className="w-24 h-16 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-100 relative">
                <img
                  src={selectedAircraft.imageExterior}
                  alt={selectedAircraft.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="text-[11px] font-body uppercase tracking-wider text-[#C9A052] font-semibold block">
                  {selectedAircraft.categoryLabel}
                </span>
                <h4 className="font-display text-base font-bold text-[#0F1420] leading-snug">
                  {selectedAircraft.name}
                </h4>
                <p className="text-xs text-[#555555] font-body mt-0.5">
                  Private charter · Up to {selectedAircraft.passengers} guests
                </p>
              </div>
            </div>
          </div>

          {/* Itinerary Details (Supports Multi-city legs) */}
          <div className="py-4 border-b border-[#E8E5DF] space-y-3.5 text-sm font-body">
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#888888] uppercase tracking-wider block">
                Itinerary &amp; Route
              </span>
              <span className="text-[11px] font-semibold text-[#C9A052] bg-[#F5F2EC] px-2.5 py-0.5 rounded-full">
                {tripTypeLabel}
              </span>
            </div>

            {/* Flight Legs List */}
            <div className="space-y-3">
              {legsList.map((leg, index) => {
                const legDepFBO = getAirportFBO(leg.from);
                const legArrFBO = getAirportFBO(leg.to);
                return (
                  <div
                    key={leg.id || index}
                    className="p-3 rounded-xl bg-[#F5F2EC]/60 border border-[#E8E5DF] space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[11px] text-[#888888] font-semibold">
                      <span>{isMultiCity ? `Leg ${index + 1}` : "Direct Flight"}</span>
                      <span>{leg.departureDate} · {leg.departureTime}</span>
                    </div>

                    <div className="flex items-center gap-2 font-medium text-[#0F1420] text-xs">
                      <span className="truncate max-w-[130px] font-semibold">{leg.from}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C9A052] flex-shrink-0" />
                      <span className="truncate max-w-[130px] font-semibold">{leg.to}</span>
                    </div>

                    <div className="text-[10px] text-gray-500 pt-0.5 border-t border-gray-200/50 flex flex-col gap-0.5">
                      <span className="truncate">Departure: {legDepFBO.name}</span>
                      <span className="truncate">Arrival: {legArrFBO.name}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* General Meta */}
            <div className="grid grid-cols-2 gap-2 pt-1 text-xs text-[#555555]">
              <div>
                <span className="text-[#888888] block text-[11px]">Travelers</span>
                <span className="font-semibold text-[#0F1420]">
                  {passengersLabel}
                </span>
              </div>
              <div>
                <span className="text-[#888888] block text-[11px]">Baggage Allowance</span>
                <span className="font-semibold text-[#0F1420]">
                  {booking.luggageTotalWeightKg ? `${booking.luggageTotalWeightKg} kg total` : "Standard executive"}
                </span>
              </div>
            </div>

            {/* Special Operational Limitations Notice */}
            {hasSpecialAirport && (
              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2 text-[11px] text-amber-900 leading-snug">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Operational limitations apply:</strong> Itinerary contains specialized airfield(s) (e.g. LFTZ). Subject to certified crew qualification &amp; precise payload confirmation.
                </span>
              </div>
            )}
          </div>

          {/* Price Breakdown */}
          <div className="py-4 border-b border-[#E8E5DF] space-y-2.5 text-sm font-body">
            <span className="text-xs font-semibold text-[#0F1420] uppercase tracking-wider block mb-2">
              Price breakdown (USD)
            </span>

            <div className="flex justify-between items-center text-xs text-[#555555]">
              <span>
                Aircraft charter ({selectedAircraft.name}
                {isMultiCity ? ` · ${numLegs} legs` : ""})
              </span>
              <span className="font-semibold text-[#0F1420]">
                ${charterPrice.toLocaleString()}
              </span>
            </div>

            <div className="flex justify-between items-center text-xs text-[#555555]">
              <span>Airport VIP handling &amp; ramp fees ({numLegs} legs)</span>
              <span className="font-medium text-[#0F1420]">
                ${handlingFee.toLocaleString()}
              </span>
            </div>

            <div className="flex justify-between items-center text-xs text-[#555555]">
              <span>Aviation taxes &amp; regulatory fees ({numLegs} legs)</span>
              <span className="font-medium text-[#0F1420]">
                ${taxesFee.toLocaleString()}
              </span>
            </div>

            {addedServices.map((service) => (
              <div
                key={service.id}
                className="flex justify-between items-center text-xs text-[#555555]"
              >
                <span className="text-[#0F1420] font-medium">
                  + {service.name}
                </span>
                <span className="font-semibold text-[#0F1420]">
                  {service.price > 0 ? `Estimated $${service.price.toLocaleString()}` : "Included"}
                </span>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="pt-4 flex items-baseline justify-between font-body">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#888888] block">
                Journey total quote
              </span>
              <span className="text-[11px] text-[#888888]">
                All {numLegs} legs &amp; taxes included
              </span>
            </div>
            <div className="text-right">
              <span className="font-display text-2xl font-bold text-[#0F1420]">
                ${journeyTotal.toLocaleString()}
              </span>
              <span className="block text-[10px] text-gray-400 uppercase tracking-widest font-semibold">
                USD ($)
              </span>
            </div>
          </div>
        </div>

        {/* Dark Navy Concierge Card */}
        <div
          onClick={() => {
            if (typeof window !== "undefined") {
              window.dispatchEvent(new Event("open-concierge-chat"));
            }
          }}
          className="bg-[#0F1420] text-white rounded-2xl p-6 border border-[#0F1420] hover:border-[#C9A052]/60 transition-all cursor-pointer group shadow-sm"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-[#C9A052]/20 flex items-center justify-center flex-shrink-0 text-[#C9A052] group-hover:bg-[#C9A052]/30 transition-colors">
              <Headphones className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[11px] uppercase tracking-wider text-[#C9A052] font-semibold block">
                Dedicated Concierge
              </span>
              <p className="text-sm font-body text-gray-200 leading-snug">
                A personal point of contact.
              </p>
              <p className="text-xs text-gray-400 font-body">
                Available 24/7 for custom requests, ground transfers, and bespoke catering.
              </p>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C9A052] group-hover:text-[#E8D5A3] transition-colors">
              <span>Speak to your concierge</span>
              <MessageCircle className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
            </span>
            <span className="text-[10px] text-gray-400 uppercase tracking-wider font-mono">
              Live Chat
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
