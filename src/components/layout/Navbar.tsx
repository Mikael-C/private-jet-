"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";
import OrbeloLogo, { OrbeloLogoConceptShowcase } from "@/components/ui/OrbeloLogo";

const navLinks = [
  { name: "Private charter", href: "/booking" },
  { name: "Aircraft categories", href: "/fleet" },
  { name: "Destinations", href: "/destinations" },
  { name: "FBO Directory", href: "/fbo-directory" },
  { name: "About us", href: "/about" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showLogoConcepts, setShowLogoConcepts] = useState(false);
  const [selectedConcept, setSelectedConcept] = useState<1 | 2 | 3 | 4>(1);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-[#0F1420]/95 backdrop-blur-md shadow-lg shadow-black/20 py-3.5"
            : "bg-[#0F1420] py-4 sm:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 flex items-center justify-between">
          {/* Brand Logo with Orbelo Plane Emblem */}
          <Link
            href="/"
            className="flex items-center focus:outline-none group"
            aria-label="Orbelo Private Aviation Home"
          >
            <OrbeloLogo concept={selectedConcept} size="md" variant="gold" />
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-9">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-white text-sm font-body font-medium opacity-80 hover:opacity-100 hover:text-[#C9A052] transition-all"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
         

            <button
              onClick={() => window.dispatchEvent(new Event("open-concierge-chat"))}
              className="btn-nav"
            >
              <span>Contact concierge</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setShowLogoConcepts(true)}
              className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/10 text-[#C9A052] border border-[#C9A052]/30"
            >
              Logos
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-white focus:outline-none hover:text-gold transition-colors"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#0F1420] border-t border-white/10 px-6 py-6 transition-all duration-300">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-white text-base font-body font-medium py-2 opacity-80 hover:opacity-100 hover:text-gold transition-all"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 mt-2 border-t border-white/10">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    window.dispatchEvent(new Event("open-concierge-chat"));
                  }}
                  className="btn-nav w-full justify-center text-center"
                >
                  <span>Contact concierge</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Logo Showcase Modal */}
      <OrbeloLogoConceptShowcase
        isOpen={showLogoConcepts}
        onClose={() => setShowLogoConcepts(false)}
        currentConcept={selectedConcept}
        onSelectConcept={(c) => setSelectedConcept(c)}
      />
    </>
  );
}
