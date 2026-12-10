import Link from "next/link";
import Reveal from "./Reveal";
import { OrbMark, Plane } from "./Icons";
import CuratorStart from "./CuratorStart";

const TICKER = ["LAGOS → LONDON", "ABUJA → DUBAI", "ACCRA → GENEVA", "NAIROBI → DUBAI", "JOHANNESBURG → LAGOS", "LAGOS → NEW YORK", "RIYADH → PARIS", "TORONTO → ACCRA"];

export function Ticker() {
  const items = [...TICKER, ...TICKER];
  return (
    <div className="oa-ticker" aria-hidden="true">
      <div>
        {items.map((t, k) => (
          <span key={k}>
            {t}
            <Plane size={14} />
          </span>
        ))}
      </div>
    </div>
  );
}

export function PromiseSection() {
  return (
    <section className="oa-wrap oa-section">
      <Reveal>
        <p className="oa-eyebrow">What we stand for</p>
        <h2 className="oa-h2" style={{ maxWidth: 760, marginBottom: 48 }}>
          Two halves of <span className="oa-em">one promise.</span>
        </h2>
      </Reveal>
      <div className="oa-grid-2">
        <Reveal className="oa-card oa-card-light">
          <h3>A human touch on every message.</h3>
          <p>No call centres, no ticket numbers. A named person from our desk — or the Curator who introduced you — reads your request and writes back.</p>
          <div className="oa-bubbles" aria-label="Example conversation">
            <div className="oa-bubble you">Lagos to London on Friday, four of us. Morning if possible.</div>
            <div className="oa-bubble desk">Good afternoon — happy to arrange that. Do you prefer Farnborough or Luton on arrival? I&rsquo;ll have options for you shortly.</div>
            <div className="oa-typing" aria-label="Desk is typing">
              <i />
              <i />
              <i />
            </div>
          </div>
        </Reveal>
        <Reveal className="oa-card oa-card-dark" delay={120}>
          <h3>Precision behind every flight.</h3>
          <p>Behind the conversation sits an operations desk: sourcing, contracts, flight briefs and tracking, run to European standards.</p>
          <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap", marginTop: 6 }}>
            <div className="oa-attitude" aria-hidden="true">
              <div>
                <i />
                <i />
              </div>
              <b />
              <em />
            </div>
            <dl className="oa-data" style={{ flex: "1 1 180px", margin: 0 }}>
              <div>
                <dt>TRIP</dt>
                <dd>FE4578</dd>
              </div>
              <div>
                <dt>ROUTE</dt>
                <dd>DNMM → EGLF</dd>
              </div>
              <div>
                <dt>STATUS</dt>
                <dd>Confirmed</dd>
              </div>
              <div>
                <dt>BRIEF</dt>
                <dd>FB-…-005</dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const WINDOWS = [
  { t1: "30%", t2: "58%", d1: "0s", d2: "-4s" },
  { t1: "22%", t2: "50%", d1: "-3s", d2: "-8s" },
  { t1: "36%", t2: "62%", d1: "-6s", d2: "-2s" },
];

export function Porthole() {
  return (
    <section className="oa-ink oa-section" style={{ overflow: "hidden" }}>
      <div className="oa-wrap" style={{ display: "flex", flexWrap: "wrap", gap: 56, alignItems: "center" }}>
        <Reveal style={{ flex: "1 1 380px", minWidth: 0 }}>
          <p className="oa-eyebrow on-dark">FL 410 · Above the weather</p>
          <h2 className="oa-h2" style={{ fontSize: "clamp(52px, 6.5vw, 96px)", lineHeight: 0.95, marginBottom: 22 }}>
            The view from <span className="oa-em on-dark">your</span> seat.
          </h2>
          <p className="oa-lede" style={{ fontSize: 18, maxWidth: 440 }}>
            No queues, no strangers, no timetable. Just the cabin, the people you chose, and the sky on your schedule.
          </p>
        </Reveal>
        <div className="oa-windows" aria-hidden="true" style={{ flex: "1 1 560px" }}>
          {WINDOWS.map((w, k) => (
            <div className="oa-window" key={k}>
              <div>
                <i className="c1" style={{ top: w.t1, animationDelay: w.d1 }} />
                <i className="c2" style={{ top: w.t2, animationDelay: w.d2 }} />
                <i className="haze" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { n: "01", t: "Start a conversation", d: "A few questions in our chat, through your Curator, or by phone." },
  { n: "02", t: "A person takes over", d: "Our desk or your Curator — we aim to reply within 30 minutes." },
  { n: "03", t: "Your offer", d: "Aircraft options from vetted operators, each with one clear price." },
  { n: "04", t: "Sign and pay", d: "Agreement and payment in your Folio, from any device." },
  { n: "05", t: "Flight brief", d: "Aircraft, tail, crew, FBO and timings — all in one brief." },
  { n: "06", t: "Wheels up", d: "We watch the flight with you, until you arrive." },
];

export function HowItWorks() {
  return (
    <section id="how" className="oa-dark oa-section" style={{ position: "relative", overflow: "hidden" }}>
      <div className="oa-runway" aria-hidden="true">
        <div />
      </div>
      <div className="oa-wrap" style={{ position: "relative" }}>
        <Reveal>
          <p className="oa-eyebrow">From message to wheels-up</p>
          <h2 className="oa-h2" style={{ marginBottom: 56 }}>
            Six steps. <span className="oa-em">One person</span> with you throughout.
          </h2>
        </Reveal>
        <div className="oa-track" aria-hidden="true">
          <i />
          <span>
            <Plane size={24} />
          </span>
        </div>
        <ol className="oa-steps">
          {STEPS.map((s, k) => (
            <Reveal as="li" key={s.n} delay={k * 80}>
              <span className="n">{s.n}</span>
              <span className="t">{s.t}</span>
              <span className="d">{s.d}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

const ROUTE_CARDS = [
  { a: "DNMM", b: "EGLF", name: "Lagos — London", note: "Business, family and the season in town." },
  { a: "DNAA", b: "OMDB", name: "Abuja — Dubai", note: "Meetings, shopping, connections onward." },
  { a: "DGAA", b: "LSGG", name: "Accra — Geneva", note: "Private banking and the Alps in winter." },
  { a: "HKJK", b: "OMDB", name: "Nairobi — Dubai", note: "East Africa to the Gulf, on your schedule." },
  { a: "FAOR", b: "DNMM", name: "Johannesburg — Lagos", note: "Across the continent, no connections." },
  { a: "DNMM", b: "KTEB", name: "Lagos — New York", note: "Non-stop on an ultra long range jet." },
];

export function Routes() {
  return (
    <section className="oa-wrap" style={{ paddingTop: "clamp(72px, 10vw, 100px)", paddingBottom: 60 }}>
      <Reveal>
        <p className="oa-eyebrow">Where we fly</p>
        <h2 className="oa-h2" style={{ maxWidth: 820, marginBottom: 36 }}>
          African roots. <span className="oa-em">A global reach.</span>
        </h2>
      </Reveal>
      <div className="oa-routes">
        {ROUTE_CARDS.map((r, k) => (
          <Reveal className="oa-route" key={r.name} delay={(k % 3) * 80}>
            <div className="codes">
              <span>{r.a}</span>
              <i aria-hidden="true" />
              <span>{r.b}</span>
            </div>
            <div className="name">{r.name}</div>
            <div className="note">{r.note}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Curators() {
  return (
    <section id="curators" className="oa-wrap" style={{ paddingTop: 60, paddingBottom: "clamp(72px, 10vw, 100px)" }}>
      <Reveal className="oa-curators">
        <div style={{ minWidth: 0 }}>
          <p className="oa-eyebrow on-dark">For Curators</p>
          <h2 className="oa-h2" style={{ fontSize: "clamp(44px, 5.5vw, 76px)", marginBottom: 20 }}>
            You know the people. <span className="oa-em on-dark">We run the flight.</span>
          </h2>
          <p className="oa-lede" style={{ color: "var(--oa-mist)", maxWidth: 540 }}>
            Curators are independent agents with a strong network. You introduce the client and stay the name they trust; our desk sources the aircraft, prepares the offer and runs every flight. You follow each trip in your own Curator app. No aviation background needed.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 30 }}>
            <CuratorStart />
            <Link href="#verify" className="oa-btn oa-btn-ghost">
              Verify a Curator
            </Link>
          </div>
        </div>
        <div>
          <div className="oa-ccard">
            <div className="shine" aria-hidden="true" />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative" }}>
              <span style={{ fontFamily: "var(--oa-serif)", fontSize: 23 }}>OrbAero</span>
              <OrbMark size={40} tone="gold" />
            </div>
            <div style={{ position: "relative" }}>
              <div className="oa-mono" style={{ fontSize: 11, letterSpacing: "0.24em", color: "var(--oa-gold)" }}>
                CURATOR
              </div>
              <div style={{ fontSize: 12.5, color: "var(--oa-mist)", marginTop: 4 }}>Scan to verify</div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Trust() {
  const checks = [
    { n: "01", t: "Vetted operators", d: "Every flight is operated by a certified air operator that meets our standards, including minimum insurance cover. Your aircraft and tail appear on your flight brief." },
    { n: "02", t: "One clear price", d: "One total per trip, passenger fees included. If anything changes after you book, you receive a revised agreement — never a surprise." },
    { n: "03", t: "Quiet discretion", d: "Your details stay with the people handling your trip. We contract with you directly, as one point of responsibility." },
  ];
  return (
    <section className="oa-wrap oa-section">
      <Reveal>
        <p className="oa-eyebrow">Confidence before take-off</p>
        <h2 className="oa-h2" style={{ marginBottom: 44 }}>
          What we check, so you don&rsquo;t have to.
        </h2>
      </Reveal>
      <div className="oa-checks">
        {checks.map((c, k) => (
          <Reveal key={c.n} delay={k * 100}>
            <div className="oa-mono" style={{ fontSize: 12, color: "var(--oa-gold-deep)" }}>
              CHECK {c.n}
            </div>
            <h3>{c.t}</h3>
            <p>{c.d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Founder({ photo }: { photo?: string }) {
  return (
    <section id="founder" className="oa-section" style={{ background: "var(--oa-sand)" }}>
      <div className="oa-wrap oa-founder">
        <Reveal className={`oa-portrait${photo ? "" : " is-empty"}`}>
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt="Obiefuna Ezeokeke, founder of OrbAero" loading="lazy" />
          ) : (
            <>
              <span className="mono" aria-hidden="true">
                OE
              </span>
              <span className="cap">FOUNDER</span>
            </>
          )}
        </Reveal>
        <Reveal delay={120} style={{ minWidth: 0 }}>
          <p className="oa-eyebrow">A note from the founder</p>
          <p className="oa-quote">
            I started OrbAero with a simple belief: wherever in the world you fly from, you deserve the same standard of care. Private aviation should feel personal — a real person who answers, an operation you can trust, and nothing left to chance. Whether your journey begins in Lagos, Dubai, London or New York, that is what we bring to every flight.{" "}
            <span className="oa-em">We take care of the journey, so you can arrive for what matters.</span>
          </p>
          <p style={{ marginTop: 16, fontWeight: 600 }}>
            Obiefuna Ezeokeke <span style={{ fontWeight: 400, color: "var(--oa-text-3)" }}>· Founder</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
