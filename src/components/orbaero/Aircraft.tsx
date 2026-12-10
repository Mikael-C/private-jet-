"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Reveal from "./Reveal";
import { Plane } from "./Icons";

const CATS = [
  { name: "Light jet", code: "CAT · L", seats: "4–7", use: "Short regional hops", ex: "Phenom 300E, CJ3+", text: "Quick, efficient and able to use smaller airports — ideal for a one- to three-hour trip with a small group.", size: 90 },
  { name: "Midsize", code: "CAT · M", seats: "7–9", use: "Regional, up to ~5 h", ex: "Citation XLS+, Learjet 75", text: "A stand-up cabin feel and more luggage, for regional business days and short getaways.", size: 120 },
  { name: "Super midsize", code: "CAT · SM", seats: "8–10", use: "Longer regional, coast to coast", ex: "Praetor 600, Challenger 350", text: "Range and comfort for flights such as Abuja to Dubai, with a full-height cabin.", size: 150 },
  { name: "Large jet", code: "CAT · LG", seats: "10–14", use: "Intercontinental", ex: "Falcon 900LX, Legacy 600", text: "Separate cabin zones and the range to link West Africa with Europe non-stop.", size: 180 },
  { name: "Ultra long range", code: "CAT · ULR", seats: "12–16", use: "Global, non-stop", ex: "Global 6000, G650ER", text: "For the longest legs — Lagos to New York, Johannesburg to London — with room to rest.", size: 210 },
];

export default function Aircraft() {
  const [sel, setSel] = useState(3);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const c = CATS[sel];

  // Arrow keys move between the tabs (WAI-ARIA tabs pattern)
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, k: number) => {
    let n = k;
    if (e.key === "ArrowRight") n = (k + 1) % CATS.length;
    else if (e.key === "ArrowLeft") n = (k - 1 + CATS.length) % CATS.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = CATS.length - 1;
    else return;
    e.preventDefault();
    setSel(n);
    tabs.current[n]?.focus();
  };

  return (
    <section id="fleet" className="oa-wrap oa-section">
      <Reveal style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-end", justifyContent: "space-between", marginBottom: 44 }}>
        <div>
          <p className="oa-eyebrow">Aircraft categories</p>
          <h2 className="oa-h2">
            The right size for <span className="oa-em">the journey.</span>
          </h2>
        </div>
        <p style={{ maxWidth: 380, fontSize: 15.5, lineHeight: 1.6, color: "var(--oa-text-2)" }}>
          Choose a category to see what it suits. We match the exact aircraft to your route, passengers and airports.
        </p>
      </Reveal>

      <div className="oa-tabs" role="tablist" aria-label="Aircraft category">
        {CATS.map((k, i) => (
          <button
            key={k.name}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`oa-cat-tab-${i}`}
            aria-selected={i === sel}
            aria-controls="oa-cat-panel"
            tabIndex={i === sel ? 0 : -1}
            className="oa-tab"
            onClick={() => setSel(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {k.name}
          </button>
        ))}
      </div>

      <div className="oa-cat" id="oa-cat-panel" role="tabpanel" aria-labelledby={`oa-cat-tab-${sel}`}>
        <div className="oa-cat-art" aria-hidden="true">
          <div className="ring1" />
          <div className="ring2" />
          <Plane style={{ width: c.size + 30, height: c.size + 30 }} />
        </div>
        <div className="oa-cat-body" key={sel}>
          <p className="oa-mono" style={{ fontSize: 12, letterSpacing: "0.16em", color: "var(--oa-gold)" }}>
            {c.code}
          </p>
          <h3>{c.name}</h3>
          <p>{c.text}</p>
          <dl className="oa-cat-facts" style={{ margin: 0 }}>
            <div>
              <dt>TYPICAL SEATS</dt>
              <dd className="big">{c.seats}</dd>
            </div>
            <div>
              <dt>SUITS</dt>
              <dd>{c.use}</dd>
            </div>
            <div>
              <dt>EXAMPLES</dt>
              <dd>{c.ex}</dd>
            </div>
          </dl>
        </div>
        <p className="oa-cat-note">Representative only. Seating, range and cabin vary by aircraft and operator.</p>
      </div>
    </section>
  );
}
