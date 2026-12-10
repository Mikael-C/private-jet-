"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MenuIcon, OrbMark } from "./Icons";

const LINKS = [
  { label: "How it works", href: "/#how" },
  { label: "Aircraft", href: "/#fleet" },
  { label: "Your Folio", href: "/#folio" },
  { label: "Curators", href: "/#curators" },
  { label: "Verify a Curator", href: "/#verify" },
  { label: "About", href: "/#founder" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on navigation and on Escape
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Older pages still fire "open-concierge-chat"; it now takes the visitor to the desk chat
  useEffect(() => {
    const go = () => router.push("/#enquire");
    window.addEventListener("open-concierge-chat", go);
    return () => window.removeEventListener("open-concierge-chat", go);
  }, [router]);

  return (
    <header className={`oa-header${scrolled ? " is-scrolled" : ""}`}>
      <nav aria-label="Main">
        <Link href="/" className="oa-brand" aria-label="OrbAero, home">
          <OrbMark />
          <span>OrbAero</span>
        </Link>
        <div className="oa-navlinks">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </div>
        <Link href="/#enquire" className="oa-btn oa-btn-gold">
          Begin a journey
        </Link>
        <button
          type="button"
          className="oa-burger"
          aria-expanded={open}
          aria-controls="oa-mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <MenuIcon open={open} />
        </button>
      </nav>
      <div id="oa-mobile-nav" className={`oa-mobile-nav${open ? " is-open" : ""}`} aria-hidden={!open}>
        <ul>
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/#enquire" className="oa-btn oa-btn-gold" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
              Begin a journey
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
