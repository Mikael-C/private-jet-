"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PLANE_PATH, Plane } from "./Icons";

const BOARD = [
  ["LAGOS  LONDON", "DNMM → EGLF", "Large jet"],
  ["ABUJA  DUBAI", "DNAA → OMDB", "Super midsize"],
  ["ACCRA  GENEVA", "DGAA → LSGG", "Large jet"],
  ["LAGOS  NEW YORK", "DNMM → KTEB", "Ultra long range"],
  ["NAIROBI DUBAI", "HKJK → OMDB", "Midsize"],
  ["JOBURG  LAGOS", "FAOR → DNMM", "Super midsize"],
] as const;

const CITIES: [string, number, number][] = [
  ["TORONTO", 60, 112],
  ["NEW YORK", 78, 132],
  ["LONDON", 300, 78],
  ["PARIS", 318, 96],
  ["GENEVA", 330, 102],
  ["RIYADH", 440, 196],
  ["DUBAI", 472, 182],
  ["ACCRA", 312, 268],
  ["LAGOS", 330, 262],
  ["ABUJA", 348, 252],
  ["NAIROBI", 440, 300],
  ["JOHANNESBURG", 398, 360],
];

// Labels that would collide sit to the left of their dot
const LEFT_LABEL = new Set(["ACCRA", "PARIS"]);
// On phones the map is small: only these labels stay, set larger
const KEY_CITY = new Set(["LONDON", "NEW YORK", "DUBAI", "LAGOS", "NAIROBI", "JOHANNESBURG"]);

const ROUTES = [
  { d: "M330 262 Q 270 140 300 78", gold: true, dur: 3, delay: 0, w: 1.6 },
  { d: "M348 252 Q 420 150 472 182", gold: true, dur: 3.4, delay: 0.4, w: 1.6 },
  { d: "M330 262 Q 180 120 78 132", gold: false, dur: 3.8, delay: 0.8, w: 1.4, o: 0.55 },
  { d: "M312 268 Q 300 150 330 102", gold: false, dur: 3, delay: 1.2, w: 1.2, o: 0.4 },
  { d: "M440 300 Q 480 230 472 182", gold: false, dur: 3, delay: 1.6, w: 1.2, o: 0.4 },
  { d: "M398 360 Q 340 330 330 262", gold: false, dur: 3, delay: 2, w: 1.2, o: 0.4 },
];

const FLYERS = [
  { d: ROUTES[0].d, dur: 7, begin: 0, size: 22, color: "#EFE9DF" },
  { d: ROUTES[1].d, dur: 8, begin: 1.5, size: 18, color: "#B6924F" },
  { d: ROUTES[2].d, dur: 11, begin: 3, size: 18, color: "#EFE9DF" },
];

function FlapBoard() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % BOARD.length), 3200);
    return () => clearInterval(t);
  }, []);
  const [label, codes, cat] = BOARD[i];
  const chars = label.padEnd(15, " ").split("");
  return (
    <div className="oa-board" role="img" aria-label={`Now routing: ${label.replace(/\s+/g, " to ")}, ${cat}`}>
      <span className="oa-board-label">NOW ROUTING</span>
      <div className="oa-board-chars" key={i} aria-hidden="true">
        {chars.map((ch, k) => (
          <span key={k} style={{ animationDelay: `${k * 0.04}s` }}>
            {ch === " " ? " " : ch}
          </span>
        ))}
      </div>
      <span className="oa-board-meta" aria-hidden="true">
        {codes} · {cat}
      </span>
    </div>
  );
}

function RouteMap() {
  return (
    <svg className="oa-map" viewBox="0 0 640 400" aria-hidden="true" focusable="false">
      {ROUTES.map((r, k) => (
        <path
          key={k}
          className="route"
          d={r.d}
          fill="none"
          stroke={r.gold ? "#B6924F" : "#EFE9DF"}
          strokeOpacity={r.o ?? 1}
          strokeWidth={r.w}
          style={{ animationDuration: `${r.dur}s`, animationDelay: `${r.delay}s` }}
        />
      ))}
      {CITIES.map(([name, x, y], k) => (
        <g key={name}>
          <circle className="city-dot-pulse" cx={x} cy={y} r={4} fill="#B6924F" style={{ animationDelay: `${k * 0.3}s` }} />
          <circle cx={x} cy={y} r={3} fill="#EFE9DF" />
          <text
            x={LEFT_LABEL.has(name) ? x - 9 : x + 9}
            y={name === "NEW YORK" ? y + 15 : y + 3.5}
            textAnchor={LEFT_LABEL.has(name) ? "end" : "start"}
            fill="#B9C0CC"
            className={`city-label${KEY_CITY.has(name) ? "" : " minor"}`}
          >
            {name}
          </text>
        </g>
      ))}
      {FLYERS.map((f, k) => (
        <g key={k} color={f.color} opacity={0}>
          <path d={PLANE_PATH} fill="currentColor" transform={`translate(${-f.size / 2} ${-f.size / 2}) scale(${f.size / 24})`} />
          <animateMotion dur={`${f.dur}s`} begin={`${f.begin}s`} repeatCount="indefinite" rotate="auto" path={f.d} />
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.08;0.9;1" dur={`${f.dur}s`} begin={`${f.begin}s`} repeatCount="indefinite" />
        </g>
      ))}
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="top" className="oa-hero oa-dots">
      <div className="oa-hero-rings" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="oa-hero-jet" aria-hidden="true">
        <i />
        <Plane size={120} />
      </div>

      <div className="oa-wrap oa-hero-grid">
        <div style={{ minWidth: 0 }}>
          <p className="oa-eyebrow on-dark" style={{ marginBottom: 18 }}>
            Private charter · Africa · Middle East · Europe · Americas
          </p>
          <h1>
            Let&rsquo;s
            <br />
            <em>Fly.</em>
          </h1>
          <p className="oa-hero-tag">
            A human touch on every message.
            <br />
            Precision behind every flight.
          </p>
          <p className="oa-hero-copy">Tell us where you need to be. A person answers, finds the right aircraft from vetted operators, and looks after every detail until you land.</p>
          <div className="oa-hero-ctas">
            <Link href="#enquire" className="oa-btn oa-btn-gold">
              Begin a journey
            </Link>
            <Link href="#curators" className="oa-btn oa-btn-ghost">
              Become a Curator
            </Link>
          </div>
        </div>

        <div className="oa-hero-side">
          <FlapBoard />
          <RouteMap />
        </div>
      </div>

      <div className="oa-wrap oa-lights" aria-hidden="true">
        {Array.from({ length: 28 }, (_, k) => (
          <span key={k} style={{ animationDelay: `${((k * 1.8) / 28).toFixed(2)}s` }} />
        ))}
      </div>

      <div className="oa-promises">
        <ul>
          <li>
            <b>01 ·</b> A person replies — we aim for 30 min
          </li>
          <li>
            <b>02 ·</b> Operators vetted against our standards
          </li>
          <li>
            <b>03 ·</b> One price per trip, all-in
          </li>
          <li>
            <b>04 ·</b> Clients and routes worldwide
          </li>
        </ul>
      </div>
    </section>
  );
}
