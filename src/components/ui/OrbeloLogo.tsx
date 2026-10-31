"use client";

import React from "react";

export interface OrbeloLogoProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  variant?: "full" | "compact" | "emblem-only" | "monochrome-white" | "monochrome-dark" | "gold";
  concept?: 1 | 2 | 3 | 4;
  className?: string;
}

/**
 * Orbelo Luxury Aviation Brand Logo
 * Features realistic aerodynamic private jet silhouette & wings motif
 * Designed to represent bespoke private aviation with timeless elegance.
 */
export default function OrbeloLogo({
  size = "md",
  variant = "full",
  concept = 1,
  className = "",
}: OrbeloLogoProps) {
  // Dimensions map
  const dimensions = {
    xs: { height: 24, emblemSize: 22, fontSize: "text-base", subSize: "text-[7px]" },
    sm: { height: 32, emblemSize: 28, fontSize: "text-lg", subSize: "text-[8px]" },
    md: { height: 40, emblemSize: 34, fontSize: "text-2xl", subSize: "text-[9px]" },
    lg: { height: 50, emblemSize: 44, fontSize: "text-3xl", subSize: "text-[10px]" },
    xl: { height: 64, emblemSize: 56, fontSize: "text-4xl", subSize: "text-[12px]" },
  }[size];

  // Color schemes
  const isWhite = variant === "monochrome-white";
  const isDark = variant === "monochrome-dark";
  const isGold = variant === "gold";

  const primaryFill = isWhite
    ? "#FFFFFF"
    : isDark
    ? "#0F1420"
    : isGold
    ? "#C9A052"
    : "#C9A052"; // Brand luxury gold

  const accentFill = isWhite
    ? "#E8D5A3"
    : isDark
    ? "#C9A052"
    : "#0F1420"; // Brand midnight navy

  const textPrimaryClass = isWhite
    ? "text-white"
    : isDark
    ? "text-[#0F1420]"
    : isGold
    ? "text-[#C9A052]"
    : "text-white";

  const textSecondaryClass = isWhite
    ? "text-[#E8D5A3]/90"
    : isDark
    ? "text-[#C9A052]"
    : isGold
    ? "text-white/80"
    : "text-[#C9A052]";

  // SVG Jet & Wing Emblem Concepts
  const renderEmblem = () => {
    switch (concept) {
      // Concept 1: Classic Swept-Wing Supersonic Jet with Ascending Golden Horizon
      case 1:
      default:
        return (
          <svg
            width={dimensions.emblemSize}
            height={dimensions.emblemSize}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="shrink-0 transition-transform duration-300 group-hover:scale-105"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="orbeloGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F5D076" />
                <stop offset="50%" stopColor="#C9A052" />
                <stop offset="100%" stopColor="#9A752B" />
              </linearGradient>
              <linearGradient id="orbeloJetWing" x1="20%" y1="0%" x2="80%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#C9A052" />
              </linearGradient>
            </defs>

            {/* Subtle Circular Compass / Flight Meridian Ring */}
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke={primaryFill}
              strokeWidth="2"
              strokeDasharray="4 3"
              strokeOpacity="0.4"
            />
            <circle
              cx="50"
              cy="50"
              r="41"
              stroke="url(#orbeloGoldGrad)"
              strokeWidth="1.5"
              strokeOpacity="0.7"
            />

            {/* Aerodynamic Jet Contrail Swoop */}
            <path
              d="M16 75 C 32 74, 52 64, 76 34"
              stroke="url(#orbeloGoldGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeOpacity="0.8"
            />

            {/* Realistic Aerodynamic Private Jet Silhouette in 3/4 Ascent */}
            {/* Fuselage */}
            <path
              d="M78 30 C 79 31, 78 33, 74 37 L 54 53 L 42 63 C 39 65, 36 67, 34 66 C 33 65, 34 63, 36 61 L 46 51 L 62 38 C 69 32, 75 28, 78 30 Z"
              fill={isWhite ? "#FFFFFF" : isDark ? "#0F1420" : "url(#orbeloGoldGrad)"}
            />

            {/* Swept Main Port Wing */}
            <path
              d="M59 44 L 28 47 C 24 47.5, 25 45.5, 29 43 L 53 34 Z"
              fill={primaryFill}
              fillOpacity="0.9"
            />

            {/* Swept Main Starboard Wing */}
            <path
              d="M66 38 L 84 22 C 86 20.5, 87 22, 84 24.5 L 63 43 Z"
              fill="url(#orbeloGoldGrad)"
            />

            {/* T-Tail Horizontal Stabilizer */}
            <path
              d="M37 63 L 26 69 C 24 70, 24 68.5, 27 67 L 41 61 Z"
              fill={primaryFill}
              fillOpacity="0.8"
            />
            {/* Vertical Fin */}
            <path
              d="M40 60 L 33 69 C 32 70, 31 69, 32 67 L 42 58 Z"
              fill={primaryFill}
            />

            {/* Center Star / Celestial Beacon */}
            <circle cx="78" cy="30" r="2.5" fill="#FFFFFF" />
          </svg>
        );

      // Concept 2: Crest Monogram with Dual Wing Turbofan Motif
      case 2:
        return (
          <svg
            width={dimensions.emblemSize}
            height={dimensions.emblemSize}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="shrink-0"
            aria-hidden="true"
          >
            <path
              d="M50 10 L 86 32 V 68 L 50 90 L 14 68 V 32 Z"
              stroke="#C9A052"
              strokeWidth="2.5"
            />
            {/* Center Jet */}
            <path
              d="M50 20 L 54 44 L 78 54 L 54 58 L 53 74 L 50 78 L 47 74 L 46 58 L 22 54 L 46 44 Z"
              fill="#C9A052"
            />
          </svg>
        );

      // Concept 3: Modern Minimalist Supersonic Jet Silhouette
      case 3:
        return (
          <svg
            width={dimensions.emblemSize}
            height={dimensions.emblemSize}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="shrink-0"
            aria-hidden="true"
          >
            <path
              d="M85 15 C 80 20, 68 32, 55 45 L 20 40 L 45 60 L 30 75 L 45 72 L 55 85 L 60 70 L 75 75 Z"
              fill="#C9A052"
            />
          </svg>
        );

      // Concept 4: Classic Aeronautical Wings Crest with Orbelo Initial
      case 4:
        return (
          <svg
            width={dimensions.emblemSize}
            height={dimensions.emblemSize}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="shrink-0"
            aria-hidden="true"
          >
            {/* Wings left & right */}
            <path
              d="M10 50 C 25 35, 45 40, 50 55 C 55 40, 75 35, 90 50 C 75 60, 58 55, 50 68 C 42 55, 25 60, 10 50 Z"
              fill="#C9A052"
            />
            <circle cx="50" cy="50" r="16" fill="#0F1420" stroke="#C9A052" strokeWidth="2" />
            <text x="50" y="56" fill="#FFFFFF" fontSize="16" fontWeight="bold" textAnchor="middle">
              O
            </text>
          </svg>
        );
    }
  };

  if (variant === "emblem-only") {
    return <div className={`inline-flex items-center ${className}`}>{renderEmblem()}</div>;
  }

  return (
    <div className={`inline-flex items-center gap-3 select-none group ${className}`}>
      {renderEmblem()}

      {variant !== "compact" && (
        <div className="flex flex-col leading-none">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-display font-extrabold tracking-tight ${dimensions.fontSize} uppercase`}
              style={{
                letterSpacing: "0.06em",
                fontFamily: "var(--font-manrope), -apple-system, BlinkMacSystemFont, sans-serif",
                color: "#FF6B1A",
                textShadow: "0 0 24px rgba(255,107,26,0.25)",
              }}
            >
              ORBELO
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B1A] inline-block mb-1 opacity-80" />
          </div>

          <span
            className={`font-body font-semibold tracking-[0.26em] uppercase ${dimensions.subSize} mt-0.5`}
            style={{ color: "rgba(255,255,255,0.65)" }}
          >
            Private Aviation
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * Interactive Logo Concept Showcase Modal
 * Allows client and Ebube to inspect the 4 classic, realistic logo designs side by side.
 */
export function OrbeloLogoConceptShowcase({
  isOpen,
  onClose,
  currentConcept = 1,
  onSelectConcept,
}: {
  isOpen: boolean;
  onClose: () => void;
  currentConcept?: number;
  onSelectConcept?: (conceptId: 1 | 2 | 3 | 4) => void;
}) {
  if (!isOpen) return null;

  const concepts: {
    id: 1 | 2 | 3 | 4;
    title: string;
    style: string;
    description: string;
    recommendation?: boolean;
  }[] = [
    {
      id: 1,
      title: "Concept 1: Ascending Horizon Jet",
      style: "Classic & Realistic Aerodynamic Flight",
      description:
        "A realistic private jet in 3/4 climb with swept wings, compass meridian ring, and celestial beacon. Represents precision, altitude, and global reach.",
      recommendation: true,
    },
    {
      id: 2,
      title: "Concept 2: Sovereign Aviation Shield",
      style: "Crest & Hexagonal Heritage",
      description:
        "Geometric aviation shield enclosing a clean dual-turbofan jet silhouette. Conveys European charter pedigree and executive trust.",
    },
    {
      id: 3,
      title: "Concept 3: Supersonic Silhouette",
      style: "Modern Minimalist Vector",
      description:
        "Bold, razor-sharp swept delta-wing private jet geometry with dynamic aerodynamic rake. Emphasizes pure speed and modern luxury.",
    },
    {
      id: 4,
      title: "Concept 4: Captain Aviator Wings Crest",
      style: "Traditional Aviator Insignia",
      description:
        "Classic pilot wings badge centered around the Orbelo 'O' medallion. Evokes timeless aviation prestige and captain authority.",
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in">
      <div className="bg-[#0F1420] text-white border border-[#C9A052]/40 rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
        {/* Header */}
        <div className="flex items-start justify-between pb-6 border-b border-white/10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#C9A052]">
              BRAND IDENTITY REVIEW
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
              Orbelo Logo Design Concepts
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 mt-1 max-w-xl">
              Prepared for client review with Ebube. Each concept unifies the Orbelo brand with a classic, realistic aviation motif.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            ✕
          </button>
        </div>

        {/* 4 Concepts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
          {concepts.map((item) => {
            const isSelected = currentConcept === item.id;
            return (
              <div
                key={item.id}
                onClick={() => onSelectConcept && onSelectConcept(item.id)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer relative bg-white/5 hover:bg-white/10 ${
                  isSelected
                    ? "border-[#C9A052] ring-2 ring-[#C9A052]/40 bg-[#C9A052]/5"
                    : "border-white/10"
                }`}
              >
                {item.recommendation && (
                  <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#C9A052] text-[#0F1420]">
                    Recommended
                  </span>
                )}

                <div className="py-6 flex items-center justify-center bg-[#070A10] rounded-xl mb-4 border border-white/5">
                  <OrbeloLogo concept={item.id} size="lg" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-bold text-white flex items-center justify-between">
                    <span>{item.title}</span>
                    {isSelected && <span className="text-[#C9A052] text-xs">✓ Active</span>}
                  </h3>
                  <span className="text-xs font-semibold text-[#C9A052] block">
                    {item.style}
                  </span>
                  <p className="text-xs text-gray-400 font-body leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Notes */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <span>
            Vector SVG high-resolution branding assets ready for web, mobile, aircraft livery, and print quotes.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="btn-gold px-6 py-2.5 text-xs font-bold rounded-xl whitespace-nowrap"
          >
            Done Reviewing
          </button>
        </div>
      </div>
    </div>
  );
}
