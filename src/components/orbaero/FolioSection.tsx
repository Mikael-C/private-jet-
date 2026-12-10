"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import Reveal from "./Reveal";
import { Plane } from "./Icons";
import { folioTokenFrom } from "@/lib/orbApi";

const FEATURES = [
  { n: "01", t: "Everything in one link", d: "Offer, agreement, invoices and flight brief, always the latest version." },
  { n: "02", t: "Sign and pay in minutes", d: "Approve from your phone, wherever you are." },
  { n: "03", t: "Passengers entered once", d: "Details kept private and ready for the next trip." },
  { n: "04", t: "Live flight watch", d: "Follow the aircraft from tail assignment to landing." },
  { n: "05", t: "Share with those waiting", d: "A view-only link for family, a driver or an assistant." },
  { n: "06", t: "Your person, one tap away", d: "Your desk contact or Curator, named on every trip." },
];

function OpenFolio() {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [err, setErr] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const token = folioTokenFrom(value);
    if (!token) {
      setErr("That doesn't look like a Folio link. Paste the full link from your message or email.");
      return;
    }
    setErr("");
    router.push(`/folio/${token}`);
  };
  return (
    <form className="oa-open-folio" onSubmit={submit} noValidate>
      <label htmlFor="oa-folio-link">Already booked? Open your Folio</label>
      <div className="oa-inline-form">
        <input
          id="oa-folio-link"
          className="oa-input on-dark"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (err) setErr("");
          }}
          placeholder="Paste your Folio link"
          autoComplete="off"
          spellCheck={false}
          aria-invalid={Boolean(err)}
          aria-describedby="oa-folio-help"
        />
        <button type="submit" className="oa-btn oa-btn-gold">
          Open
        </button>
      </div>
      {err ? (
        <p className="oa-err" id="oa-folio-help" role="alert">
          {err}
        </p>
      ) : (
        <p className="oa-hint" id="oa-folio-help">
          Your desk or Curator sends this link once your trip is booked.
        </p>
      )}
    </form>
  );
}

export default function FolioSection() {
  return (
    <section id="folio" className="oa-dark oa-section" style={{ overflow: "hidden" }}>
      <div className="oa-wrap oa-folio-grid">
        <Reveal style={{ minWidth: 0 }}>
          <p className="oa-eyebrow">Your OrbAero Folio</p>
          <h2 className="oa-h2" style={{ marginBottom: 22 }}>
            Every trip, in one place you can open anywhere.
          </h2>
          <p className="oa-lede">The moment you book with our desk or your Curator, your Folio opens: one private page for the whole trip, on any device. No email chains, no attachments to hunt for.</p>
          <ul className="oa-feats">
            {FEATURES.map((f) => (
              <li key={f.n}>
                <span className="num">{f.n}</span>
                <div>
                  <b>{f.t}</b>
                  <p>{f.d}</p>
                </div>
              </li>
            ))}
          </ul>
          <OpenFolio />
        </Reveal>

        <Reveal delay={150} style={{ display: "flex", justifyContent: "center" }}>
          <div className="oa-phone" aria-label="Example Folio on a phone" role="img">
            <div aria-hidden="true">
              <div className="oa-phone-top">
                <div className="oa-mono" style={{ fontSize: 10, letterSpacing: "0.14em", color: "var(--oa-gold)" }}>
                  FOLIO · FE4578
                </div>
                <div style={{ fontFamily: "var(--oa-serif)", fontSize: 30, marginTop: 6 }}>Lagos → London</div>
                <div style={{ fontSize: 12, color: "var(--oa-mist)", marginTop: 2 }}>Fri · 4 passengers · Large jet</div>
                <div className="oa-mini-track">
                  <i />
                  <span>
                    <Plane size={22} />
                  </span>
                </div>
                <div className="oa-mono" style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginTop: 4 }}>
                  <span>DNMM</span>
                  <span style={{ color: "var(--oa-gold)" }}>In flight</span>
                  <span>EGLF</span>
                </div>
              </div>
              <div className="oa-phone-rows">
                <div className="row">
                  <span>Agreement</span>
                  <span className="ok">Signed</span>
                </div>
                <div className="row">
                  <span>Payment</span>
                  <span className="ok">Received</span>
                </div>
                <div className="row">
                  <span>Passengers</span>
                  <span style={{ fontWeight: 600 }}>4 of 4</span>
                </div>
                <div className="row">
                  <span>Flight brief</span>
                  <span className="gold">Open</span>
                </div>
                <div className="oa-phone-note">
                  &ldquo;Your crew is ready and catering is on board. Have a lovely flight.&rdquo;
                  <b style={{ display: "block", marginTop: 6 }}>— Your OrbAero desk</b>
                </div>
                <div className="oa-phone-btns">
                  <span>Share flight watch</span>
                  <span>Message desk</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
