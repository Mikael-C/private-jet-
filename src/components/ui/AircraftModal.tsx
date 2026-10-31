"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  X,
  Users,
  Compass,
  Plane,
  Luggage,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  CheckCircle2,
  Wifi,
  Coffee,
  Check,
  Award,
  PhoneCall,
} from "lucide-react";
import { Aircraft } from "@/data/fleet";

interface AircraftModalProps {
  aircraft: Aircraft | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectCategory?: (categoryId: string) => void;
  bookingUrl?: string;
}

export default function AircraftModal({
  aircraft,
  isOpen,
  onClose,
  onSelectCategory,
  bookingUrl,
}: AircraftModalProps) {
  const [activePhotoIdx, setActivePhotoIdx] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<"specs" | "amenities" | "gallery">("specs");

  // Reset active photo when aircraft changes
  useEffect(() => {
    setActivePhotoIdx(0);
    setActiveTab("specs");
  }, [aircraft?.id]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !aircraft) return null;

  // Build full photo array from multiAnglePhotos or fallback to existing gallery
  const photos = aircraft.multiAnglePhotos && aircraft.multiAnglePhotos.length > 0
    ? aircraft.multiAnglePhotos
    : [
        {
          url: aircraft.imageExterior,
          label: "Exterior 3/4 Ramp Angle",
          description: "Distinctive ramp stance and aerodynamic flight profile",
        },
        {
          url: aircraft.imageInterior,
          label: "Cabin Interior & Leather Seating",
          description: "Spacious executive club seating crafted with hand-stitched leather",
        },
        ...(aircraft.imageGallery || []).map((img, idx) => ({
          url: img,
          label: `Cabin View ${idx + 1}`,
          description: "Executive appointments, in-flight connectivity, and luxury amenities",
        })),
      ];

  const currentPhoto = photos[activePhotoIdx] || photos[0];

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActivePhotoIdx((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActivePhotoIdx((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  const targetBookingHref = bookingUrl || `/booking/results?category=${aircraft.id}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-8 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden my-auto border border-[#E8E5DF] flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="bg-[#0F1420] text-white px-6 py-4 md:px-8 md:py-5 flex items-center justify-between border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#C9A052] text-[#0F1420]">
              {aircraft.categoryLabel}
            </span>
            <div className="hidden sm:block text-xs text-gray-300 font-medium">
              {aircraft.manufacturer}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="text-[10px] uppercase tracking-wider text-gray-400 block">
                Starting from
              </span>
              <span className="text-sm md:text-base font-bold text-[#C9A052] font-display">
                ${aircraft.pricePerHour.toLocaleString()} USD / hr
              </span>
            </div>
            <button
              onClick={onClose}
              aria-label="Close dialog"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus:outline-none"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto p-6 md:p-8 space-y-8 flex-1">
          {/* Main Title & Tagline */}
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#0F1420] mb-2">
              {aircraft.name}
            </h2>
            <p className="text-sm md:text-base text-gray-600 font-body leading-relaxed max-w-3xl">
              {aircraft.tagline}
            </p>
          </div>

          {/* Interactive Multi-Angle Gallery */}
          <div className="space-y-3">
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full bg-black rounded-2xl overflow-hidden shadow-inner group">
              <img
                src={currentPhoto.url}
                alt={currentPhoto.label}
                className="w-full h-full object-cover transition-all duration-500"
                onError={(e) => {
                  e.currentTarget.src = "/images/jet-exterior.jpg";
                }}
              />

              {/* Navigation Arrows */}
              <button
                type="button"
                onClick={handlePrevPhoto}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-sm transition-all opacity-80 hover:opacity-100"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={handleNextPhoto}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-sm transition-all opacity-80 hover:opacity-100"
                aria-label="Next photo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Current Angle Pill & Description */}
              <div className="absolute bottom-3 left-3 right-3 md:left-4 md:right-4 bg-[#0F1420]/85 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-white text-xs">
                <div>
                  <span className="font-bold text-[#C9A052] uppercase tracking-wider block sm:inline mr-2">
                    {currentPhoto.label}
                  </span>
                  <span className="text-gray-300 text-[11px] font-body">
                    {currentPhoto.description}
                  </span>
                </div>
                <span className="text-gray-400 text-[10px] font-mono shrink-0">
                  {activePhotoIdx + 1} / {photos.length}
                </span>
              </div>
            </div>

            {/* Gallery Thumbnails Strip */}
            <div className="flex items-center gap-2.5 overflow-x-auto pb-1 pt-0.5">
              {photos.map((photo, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActivePhotoIdx(idx)}
                  className={`relative flex-shrink-0 w-20 sm:w-24 aspect-[16/10] rounded-lg overflow-hidden border-2 transition-all ${
                    activePhotoIdx === idx
                      ? "border-[#C9A052] scale-105 shadow-md"
                      : "border-gray-200 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={photo.url}
                    alt={photo.label}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "/images/jet-exterior.jpg";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-1">
                    <span className="text-[9px] text-white font-medium truncate">
                      {photo.label.split(" ")[0]}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Key Specs Bar (6 Icons) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            <div className="p-3.5 bg-[#F5F2EC] rounded-xl border border-[#E8E5DF] text-center">
              <Users className="w-5 h-5 text-[#C9A052] mx-auto mb-1" />
              <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500 block">
                Capacity
              </span>
              <span className="font-display font-bold text-sm text-[#0F1420]">
                {aircraft.passengersLabel}
              </span>
            </div>

            <div className="p-3.5 bg-[#F5F2EC] rounded-xl border border-[#E8E5DF] text-center">
              <Compass className="w-5 h-5 text-[#C9A052] mx-auto mb-1" />
              <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500 block">
                Max Range
              </span>
              <span className="font-display font-bold text-sm text-[#0F1420]">
                {aircraft.rangeLabel}
              </span>
            </div>

            <div className="p-3.5 bg-[#F5F2EC] rounded-xl border border-[#E8E5DF] text-center">
              <Plane className="w-5 h-5 text-[#C9A052] mx-auto mb-1" />
              <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500 block">
                Cruise Speed
              </span>
              <span className="font-display font-bold text-sm text-[#0F1420]">
                {aircraft.cruiseSpeed}
              </span>
            </div>

            <div className="p-3.5 bg-[#F5F2EC] rounded-xl border border-[#E8E5DF] text-center">
              <Luggage className="w-5 h-5 text-[#C9A052] mx-auto mb-1" />
              <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500 block">
                Luggage
              </span>
              <span className="font-display font-bold text-sm text-[#0F1420]">
                {aircraft.baggageVolume}
              </span>
            </div>

            <div className="p-3.5 bg-[#F5F2EC] rounded-xl border border-[#E8E5DF] text-center">
              <Maximize2 className="w-5 h-5 text-[#C9A052] mx-auto mb-1" />
              <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500 block">
                Cabin Height
              </span>
              <span className="font-display font-bold text-sm text-[#0F1420]">
                {aircraft.cabinHeight}
              </span>
            </div>

            <div className="p-3.5 bg-[#F5F2EC] rounded-xl border border-[#E8E5DF] text-center">
              <ShieldCheck className="w-5 h-5 text-[#C9A052] mx-auto mb-1" />
              <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500 block">
                Cabin Width
              </span>
              <span className="font-display font-bold text-sm text-[#0F1420]">
                {aircraft.cabinWidth}
              </span>
            </div>
          </div>

          {/* Tabs: Specifications & Amenities Breakdown */}
          <div className="border border-[#E8E5DF] rounded-2xl p-5 md:p-6 bg-white shadow-sm space-y-6">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
              <button
                type="button"
                onClick={() => setActiveTab("specs")}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === "specs"
                    ? "bg-[#0F1420] text-white shadow-sm"
                    : "text-gray-600 hover:text-[#0F1420] hover:bg-gray-100"
                }`}
              >
                Aircraft Benefits & Cabin Details
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("amenities")}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === "amenities"
                    ? "bg-[#0F1420] text-white shadow-sm"
                    : "text-gray-600 hover:text-[#0F1420] hover:bg-gray-100"
                }`}
              >
                Amenities Checklist
              </button>
            </div>

            {/* Tab 1: Detailed Specifications Breakdown */}
            {activeTab === "specs" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Seating Layout */}
                <div className="p-4 rounded-xl bg-[#F5F2EC]/60 border border-[#E8E5DF] space-y-1.5">
                  <div className="flex items-center gap-2 text-[#0F1420] font-bold text-xs uppercase tracking-wider">
                    <span className="text-base">💺</span>
                    <span>Executive Seating Layout</span>
                  </div>
                  <p className="text-xs text-gray-700 leading-relaxed font-body">
                    {aircraft.specsDetail?.seatingDetail ||
                      `Executive seating layout accommodating up to ${aircraft.passengers} passengers with leather upholstery, club conference tables, and full recline.`}
                  </p>
                </div>

                {/* Enclosed Lavatory & Restroom */}
                <div className="p-4 rounded-xl bg-[#F5F2EC]/60 border border-[#E8E5DF] space-y-1.5">
                  <div className="flex items-center gap-2 text-[#0F1420] font-bold text-xs uppercase tracking-wider">
                    <span className="text-base">🚻</span>
                    <span>Enclosed Lavatory & Restroom</span>
                  </div>
                  <p className="text-xs text-gray-700 leading-relaxed font-body">
                    {aircraft.specsDetail?.lavatoryDetail ||
                      "Enclosed private lavatory with sliding pocket door, flushing toilet, and lighted vanity mirror."}
                  </p>
                </div>

                {/* Galley & Catering Prep */}
                <div className="p-4 rounded-xl bg-[#F5F2EC]/60 border border-[#E8E5DF] space-y-1.5">
                  <div className="flex items-center gap-2 text-[#0F1420] font-bold text-xs uppercase tracking-wider">
                    <span className="text-base">🍽️</span>
                    <span>In-Flight Galley & Refreshments</span>
                  </div>
                  <p className="text-xs text-gray-700 leading-relaxed font-body">
                    {aircraft.specsDetail?.galleyDetail ||
                      "Dedicated galley area equipped for hot beverage prep, chilled champagne/wine storage, and curated gourmet catering service."}
                  </p>
                </div>

                {/* Luggage & Equipment */}
                <div className="p-4 rounded-xl bg-[#F5F2EC]/60 border border-[#E8E5DF] space-y-1.5">
                  <div className="flex items-center gap-2 text-[#0F1420] font-bold text-xs uppercase tracking-wider">
                    <span className="text-base">🧳</span>
                    <span>Luggage Clearance & Cargo</span>
                  </div>
                  <p className="text-xs text-gray-700 leading-relaxed font-body">
                    {aircraft.specsDetail?.luggageDetail ||
                      `${aircraft.baggageVolume} of heated baggage volume accommodating passenger luggage, golf sets, and winter apparel.`}
                  </p>
                </div>

                {/* Berthing & Sleeping */}
                <div className="p-4 rounded-xl bg-[#F5F2EC]/60 border border-[#E8E5DF] space-y-1.5">
                  <div className="flex items-center gap-2 text-[#0F1420] font-bold text-xs uppercase tracking-wider">
                    <span className="text-base">🛏️</span>
                    <span>Lie-Flat Berthing & Beds</span>
                  </div>
                  <p className="text-xs text-gray-700 leading-relaxed font-body">
                    {aircraft.specsDetail?.berthingBeds ||
                      "Ergonomic club seating with deep recline positions for inflight rest."}
                  </p>
                </div>

                {/* Connectivity & Cabin Air */}
                <div className="p-4 rounded-xl bg-[#F5F2EC]/60 border border-[#E8E5DF] space-y-1.5">
                  <div className="flex items-center gap-2 text-[#0F1420] font-bold text-xs uppercase tracking-wider">
                    <Wifi className="w-4 h-4 text-[#C9A052]" />
                    <span>Wi-Fi & Cabin Atmosphere</span>
                  </div>
                  <p className="text-xs text-gray-700 leading-relaxed font-body">
                    {aircraft.specsDetail?.wifiConnectivity ||
                      "High-speed satellite connectivity with device streaming, VoIP capability, and low cabin altitude pressure."}
                  </p>
                </div>
              </div>
            )}

            {/* Tab 2: Amenities Checklist */}
            {activeTab === "amenities" && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {aircraft.amenities.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-gray-50 border border-gray-100 text-xs text-gray-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#C9A052] shrink-0" />
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>

                {aircraft.highlights && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                      Category Highlights
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {aircraft.highlights.map((hl, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-full text-xs bg-[#F5F2EC] text-[#0F1420] font-medium border border-[#E8E5DF]"
                        >
                          ✦ {hl}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Typical Aircraft in Class */}
            {aircraft.typicalAircraft && aircraft.typicalAircraft.length > 0 && (
              <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-gray-400 font-medium">Typical models in this class:</span>
                {aircraft.typicalAircraft.map((model, idx) => (
                  <span
                    key={idx}
                    className="font-semibold text-[#0F1420] bg-gray-100 px-2.5 py-0.5 rounded-md"
                  >
                    {model}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Operational & Pet Travel Assurance */}
          <div className="p-4 rounded-xl bg-[#F5F2EC] border border-[#C9A052]/30 flex items-start gap-3 text-xs text-gray-700">
            <Award className="w-5 h-5 text-[#C9A052] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold text-[#0F1420] block">
                Orbelo Operator Vetting & Pet-Friendly Assurance
              </span>
              <p className="font-body text-gray-600 leading-relaxed">
                Every charter in this category is operated exclusively under certified Air Operator Certificates (AOC) with Argus Gold/Wyvern PASS standards. Companion animals and pets are fully welcome in-cabin without kenneling on request.
              </p>
            </div>
          </div>
        </div>

        {/* Sticky Footer Actions */}
        <div className="bg-[#F5F2EC] px-6 py-4 md:px-8 border-t border-[#E8E5DF] flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-gray-500 font-medium hidden sm:block">
            Illustrative hourly charter rate. Actual quote is subject to route, positioning & landing slots.
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-gray-100 transition-colors w-1/2 sm:w-auto"
            >
              Close
            </button>

            {onSelectCategory ? (
              <button
                type="button"
                onClick={() => {
                  onSelectCategory(aircraft.id);
                  onClose();
                }}
                className="btn-primary px-6 py-2.5 text-xs font-bold flex items-center justify-center gap-2 shadow-sm w-1/2 sm:w-auto"
              >
                <span>Select this category</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <Link
                href={targetBookingHref}
                onClick={onClose}
                className="btn-primary px-6 py-2.5 text-xs font-bold flex items-center justify-center gap-2 shadow-sm w-1/2 sm:w-auto"
              >
                <span>Book this category</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
