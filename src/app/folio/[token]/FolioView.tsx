"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { Plane } from "@/components/orbaero/Icons";
import { addFolioPassenger, getFolio, savePassport, type Folio, type FolioFlight } from "@/lib/orbApi";
import { whatsappLink } from "@/lib/site";

const money = (n: number, cur: string) => {
  const sym = cur === "EUR" ? "€" : cur === "USD" ? "$" : cur === "GBP" ? "£" : `${cur} `;
  return `${sym}${(Number(n) || 0).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};
const day = (d: string, opts: Intl.DateTimeFormatOptions = { weekday: "long", day: "numeric", month: "long" }) => {
  const x = new Date(`${String(d).slice(0, 10)}T12:00:00Z`);
  return isNaN(x.getTime()) ? d : x.toLocaleDateString("en-GB", { ...opts, timeZone: "UTC" });
};

function Flights({ flights }: { flights: FolioFlight[] }) {
  const [i, setI] = useState(0);
  const [allNames, setAllNames] = useState(false);
  const [mapOk, setMapOk] = useState(true);
  const touch = useRef<number | null>(null);
  const f = flights[Math.min(i, flights.length - 1)];
  const go = (n: number) => {
    setI(Math.max(0, Math.min(flights.length - 1, n)));
    setAllNames(false);
  };
  const names = (f.names || []).slice(0, Number(f.pax) || (f.names || []).length);
  const listed = [...names, ...Array.from({ length: Math.max(0, Number(f.pax || 0) - names.length) }, () => "")];
  const visible = allNames ? listed : listed.slice(0, 4);

  const [copied, setCopied] = useState(false);
  const alertCopied = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };
  const share = async () => {
    if (!f.follow) return;
    const text = `Follow ${f.from.place || f.from.code} → ${f.to.place || f.to.code} live`;
    try {
      if (navigator.share) await navigator.share({ title: text, url: f.follow });
      else {
        await navigator.clipboard.writeText(f.follow);
        alertCopied();
      }
    } catch {
      /* the visitor closed the share sheet */
    }
  };

  return (
    <section className="oa-panel" aria-label="Flights">
      {flights.length > 1 && (
        <div className="oa-legtabs" role="tablist" aria-label="Flights" style={{ marginTop: 0, marginBottom: 12 }}>
          {flights.map((x, k) => (
            <button key={x.n} type="button" role="tab" aria-selected={k === i} className="oa-tab" style={{ minHeight: 38, fontSize: 13, flex: "none" }} onClick={() => go(k)}>
              {x.n} · {x.from.code} → {x.to.code}
            </button>
          ))}
        </div>
      )}
      <div
        key={f.n}
        style={{ animation: "oaFade .4s ease both" }}
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touch.current === null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          touch.current = null;
          if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
        }}
      >
        <p className="oa-eyebrow">
          Flight {f.n} of {flights.length} · {day(f.date)}
        </p>
        <div className="oa-times">
          <div>
            <div className="t">{f.departs || "—"}</div>
            <div className="c">
              {f.from.code}
              {f.from.place ? ` · ${f.from.place}` : ""}
            </div>
          </div>
          <div className="mid" aria-hidden="true">
            <Plane size={22} />
            <div>{f.aircraft}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="t" style={{ fontSize: 20 }}>
              {f.arrives ? `${f.arrives}` : "—"}
            </div>
            <div className="c">
              {f.to.code}
              {f.to.place ? ` · ${f.to.place}` : ""}
            </div>
          </div>
        </div>
        <div className="oa-note-box">Please be at the terminal {f.beAtTerminal ? `by ${f.beAtTerminal}` : "30 minutes before departure"}.</div>

        <div className="oa-rowx">
          <span>Terminal</span>
          <span>
            {f.from.fbo || f.from.airport || `${f.from.place} airport`}
            {f.from.address && <div className="oa-muted">{f.from.address}</div>}
          </span>
        </div>
        {f.from.embed && mapOk && (
          <div className="oa-map-frame">
            <iframe title={`Map of ${f.from.fbo || f.from.code}`} src={f.from.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" onError={() => setMapOk(false)} />
          </div>
        )}
        {f.from.map && (
          <p style={{ textAlign: "right", marginTop: 8 }}>
            <a className="oa-link" href={f.from.map} target="_blank" rel="noopener noreferrer">
              Directions in Google Maps
            </a>
          </p>
        )}
        <div className="oa-rowx">
          <span>Aircraft</span>
          <span>{[f.aircraft || "To be confirmed", f.registration, f.flightNumber ? `flight ${f.flightNumber}` : ""].filter(Boolean).join(" · ")}</span>
        </div>
        {(f.crew || []).length > 0 && (
          <div className="oa-rowx">
            <span>Your crew</span>
            <span>
              {(f.crew || []).map((m, k) => (
                <div key={k}>
                  {m.name} <span className="oa-muted">· {m.role}</span>
                </div>
              ))}
            </span>
          </div>
        )}
        {f.follow && (
          <div className="oa-rowx stack-sm">
            <span>Live flight watch</span>
            <span style={{ display: "inline-flex", gap: 14, flexWrap: "wrap", justifyContent: "flex-end" }}>
              <a className="oa-link" href={f.follow} target="_blank" rel="noopener noreferrer">
                Follow this flight
              </a>
              <button type="button" className="oa-link" style={{ background: "none", border: 0, borderBottom: "1px solid rgba(122,92,43,.35)", padding: 0, cursor: "pointer", font: "inherit" }} onClick={share}>
                {copied ? "Link copied" : "Share with those waiting"}
              </button>
            </span>
          </div>
        )}
        {f.to.map && (
          <div className="oa-rowx">
            <span>Arrival</span>
            <a className="oa-link" href={f.to.map} target="_blank" rel="noopener noreferrer">
              {f.to.fbo || f.to.airport || `${f.to.place || f.to.code} airport`}
            </a>
          </div>
        )}
        {(f.services || []).length > 0 && (
          <div style={{ marginTop: 14 }}>
            <p className="oa-eyebrow" style={{ marginBottom: 6 }}>
              On this flight
            </p>
            {(f.services || []).map((sv, k) => (
              <div className="oa-rowx" key={k}>
                <span style={{ color: "var(--oa-slate)" }}>
                  <b style={{ fontWeight: 600 }}>{sv.title}</b>
                  {sv.detail && <div style={{ fontSize: 14 }}>{sv.detail}</div>}
                  {sv.extra && <div className="oa-muted">{sv.extra}</div>}
                </span>
                <span className={`oa-pill ${sv.confirmed ? "ready" : "info"}`}>{sv.confirmed ? "Confirmed" : "Being arranged"}</span>
              </div>
            ))}
          </div>
        )}
        {listed.length > 0 && (
          <div style={{ marginTop: 14 }}>
            <p className="oa-eyebrow" style={{ marginBottom: 6 }}>
              Passengers on this flight · {listed.length}
            </p>
            {visible.map((n, k) => (
              <div className="oa-rowx" key={k}>
                {n ? <span style={{ color: "var(--oa-slate)" }}>{n}</span> : <span className="oa-muted">Name to follow</span>}
                <span />
              </div>
            ))}
            {listed.length > 4 && (
              <button type="button" className="oa-btn oa-btn-line oa-btn-sm" style={{ marginTop: 8 }} onClick={() => setAllNames(!allNames)}>
                {allNames ? "Show fewer" : `Show all ${listed.length}`}
              </button>
            )}
            {Number(f.pets) > 0 && (
              <p className="oa-muted" style={{ marginTop: 6 }}>
                {f.pets} pet{Number(f.pets) === 1 ? "" : "s"} on this flight
              </p>
            )}
          </div>
        )}
        <p className="oa-muted" style={{ marginTop: 12 }}>
          Local times at each airport. Arrival times are estimated.
        </p>
      </div>
      {flights.length > 1 && (
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, gap: 8 }}>
          <button type="button" className="oa-btn oa-btn-line oa-btn-sm" disabled={i === 0} onClick={() => go(i - 1)}>
            ← Previous flight
          </button>
          <button type="button" className="oa-btn oa-btn-line oa-btn-sm" disabled={i === flights.length - 1} onClick={() => go(i + 1)}>
            Next flight →
          </button>
        </div>
      )}
    </section>
  );
}

function PassportForm({ token, index, name, onDone }: { token: string; index: number; name: string; onDone: () => void }) {
  const [f, setF] = useState({ passportNumber: "", nationality: "", passportExpiry: "", dateOfBirth: "" });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^[A-Za-z0-9<]{5,20}$/.test(f.passportNumber.trim())) return setErr("Enter the passport number (letters and digits).");
    setBusy(true);
    setErr("");
    try {
      await savePassport(token, { index, ...f, passportNumber: f.passportNumber.trim().toUpperCase() });
      onDone();
    } catch (e2) {
      setErr((e2 as Error).message || "The details could not be saved.");
    } finally {
      setBusy(false);
    }
  };
  const id = `pp-${index}`;
  return (
    <form className="oa-form" onSubmit={submit} noValidate>
      <b>Passport · {name}</b>
      <label className="oa-sr" htmlFor={`${id}-num`}>
        Passport number
      </label>
      <input id={`${id}-num`} className="oa-input" placeholder="Passport number" value={f.passportNumber} onChange={(e) => setF({ ...f, passportNumber: e.target.value })} autoComplete="off" spellCheck={false} />
      <label className="oa-sr" htmlFor={`${id}-nat`}>
        Nationality
      </label>
      <input id={`${id}-nat`} className="oa-input" placeholder="Nationality" value={f.nationality} onChange={(e) => setF({ ...f, nationality: e.target.value })} />
      <div>
        <label className="f" htmlFor={`${id}-exp`}>
          Expiry date
        </label>
        <input id={`${id}-exp`} type="date" className="oa-input" value={f.passportExpiry} onChange={(e) => setF({ ...f, passportExpiry: e.target.value })} />
      </div>
      <div>
        <label className="f" htmlFor={`${id}-dob`}>
          Date of birth
        </label>
        <input id={`${id}-dob`} type="date" className="oa-input" value={f.dateOfBirth} onChange={(e) => setF({ ...f, dateOfBirth: e.target.value })} />
      </div>
      {err && (
        <p className="oa-err on-light" role="alert" style={{ marginTop: 0 }}>
          {err}
        </p>
      )}
      <button type="submit" className="oa-btn oa-btn-navy" disabled={busy || !f.passportNumber.trim()}>
        {busy ? "Saving…" : "Save passport details"}
      </button>
      <p className="oa-muted">Sent over an encrypted connection and kept on your passenger record for this trip and the operator&rsquo;s manifest.</p>
    </form>
  );
}

function AddPassenger({ token, flights, onDone }: { token: string; flights: FolioFlight[]; onDone: (msg: string) => void }) {
  const open = flights.filter((f) => (Number(f.pax) || 0) > (f.names || []).length);
  const [show, setShow] = useState(false);
  const [f, setF] = useState({ firstName: "", middleName: "", lastName: "" });
  const [legs, setLegs] = useState<number[]>(() => open.map((x) => x.n));
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  if (open.length === 0) return null;
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!f.firstName.trim() || !f.lastName.trim()) return setErr("Enter the first and last name.");
    if (open.length > 1 && legs.length === 0) return setErr("Choose at least one flight.");
    setBusy(true);
    setErr("");
    try {
      const res = await addFolioPassenger(token, {
        firstName: f.firstName.trim(),
        middleName: f.middleName.trim() || undefined,
        lastName: f.lastName.trim(),
        legs: open.length > 1 ? legs : undefined,
      });
      setF({ firstName: "", middleName: "", lastName: "" });
      setShow(false);
      onDone(`${res?.name || "The passenger"} added. Add their passport details below.`);
    } catch (e2) {
      setErr((e2 as Error).message || "The passenger could not be added.");
    } finally {
      setBusy(false);
    }
  };
  if (!show)
    return (
      <button type="button" className="oa-btn oa-btn-line oa-btn-sm" style={{ marginTop: 14 }} onClick={() => setShow(true)}>
        + Add a passenger
      </button>
    );
  return (
    <form className="oa-form" onSubmit={submit} noValidate style={{ marginTop: 14 }}>
      <b>Add a passenger</b>
      <input className="oa-input" aria-label="First name" placeholder="First name" value={f.firstName} onChange={(e) => setF({ ...f, firstName: e.target.value })} autoComplete="off" />
      <input className="oa-input" aria-label="Middle name (optional)" placeholder="Middle name (optional)" value={f.middleName} onChange={(e) => setF({ ...f, middleName: e.target.value })} autoComplete="off" />
      <input className="oa-input" aria-label="Last name" placeholder="Last name" value={f.lastName} onChange={(e) => setF({ ...f, lastName: e.target.value })} autoComplete="off" />
      {open.length > 1 && (
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="oa-muted" style={{ marginBottom: 4 }}>
            On which flights?
          </legend>
          {open.map((x) => (
            <label key={x.n} style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 14, padding: "3px 0" }}>
              <input type="checkbox" checked={legs.includes(x.n)} onChange={(e) => setLegs((p) => (e.target.checked ? [...p, x.n].sort((a, b) => a - b) : p.filter((n) => n !== x.n)))} />
              Flight {x.n} · {x.from.code} → {x.to.code} · {day(x.date, { day: "numeric", month: "short" })}
            </label>
          ))}
        </fieldset>
      )}
      <p className="oa-muted">Use the names exactly as in the passport.</p>
      {err && (
        <p className="oa-err on-light" role="alert" style={{ marginTop: 0 }}>
          {err}
        </p>
      )}
      <div style={{ display: "flex", gap: 8 }}>
        <button type="button" className="oa-btn oa-btn-line" onClick={() => setShow(false)} disabled={busy}>
          Cancel
        </button>
        <button type="submit" className="oa-btn oa-btn-navy" style={{ flex: 1 }} disabled={busy || !f.firstName.trim() || !f.lastName.trim()}>
          {busy ? "Saving…" : "Add passenger"}
        </button>
      </div>
    </form>
  );
}

export default function FolioView({ token }: { token: string }) {
  const [trip, setTrip] = useState<Folio | null>(null);
  const [error, setError] = useState<{ message: string; status: number } | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [saved, setSaved] = useState("");

  const load = useCallback(async () => {
    try {
      const data = await getFolio(token);
      setTrip(data);
      setError(null);
    } catch (e) {
      setError({ message: (e as Error).message, status: (e as { status?: number }).status || 0 });
    }
  }, [token]);
  useEffect(() => {
    load();
  }, [load]);

  if (error)
    return (
      <div className="oa-center-card">
        <p className="oa-eyebrow">Your OrbAero Folio</p>
        <h1>{error.status === 404 ? "We can't find this Folio." : error.status === 410 ? "This Folio is closed." : "We couldn't open your Folio."}</h1>
        <p className="oa-lede" style={{ fontSize: 16 }}>
          {error.status === 404 ? "Check that you used the full link from your message. If it still doesn't open, your desk can send it again." : error.message}
        </p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginTop: 24 }}>
          {error.status !== 404 && error.status !== 410 && (
            <button type="button" className="oa-btn oa-btn-navy" onClick={load}>
              Try again
            </button>
          )}
          <a className="oa-btn oa-btn-line" href={whatsappLink("Hello OrbAero, I can't open my Folio link.")} target="_blank" rel="noopener noreferrer">
            Message the desk
          </a>
        </div>
      </div>
    );

  if (!trip)
    return (
      <div aria-busy="true" aria-label="Loading your Folio">
        <div className="oa-skel" style={{ height: 200 }} />
        <div className="oa-skel" style={{ height: 320, marginTop: 16 }} />
        <div className="oa-skel" style={{ height: 160, marginTop: 16 }} />
      </div>
    );

  const first = trip.flights[0];
  const route = trip.flights.length
    ? [first.from.place || first.from.code, ...trip.flights.map((f) => f.to.place || f.to.code)].filter((v, i, a) => i === 0 || v !== a[i - 1]).join(" → ")
    : trip.trip;
  const pax = Math.max(trip.passengers.length, ...trip.flights.map((f) => Number(f.pax) || 0), 0);
  const ready = trip.passengers.filter((p) => p.complete).length;
  const desk = trip.contacts.find((c) => /desk/i.test(c.role)) || trip.contacts[0];

  return (
    <>
      <header className="oa-folio-hero">
        <p className="oa-mono" style={{ fontSize: 11, letterSpacing: "0.14em", color: "var(--oa-gold)" }}>
          FOLIO · {trip.trip}
        </p>
        <h1>{route}</h1>
        <p style={{ color: "var(--oa-mist)", marginTop: 8 }}>
          {[first ? day(first.date) : "", pax ? `${pax} passenger${pax === 1 ? "" : "s"}` : "", trip.flights.length > 1 ? `${trip.flights.length} flights` : ""].filter(Boolean).join(" · ")}
        </p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", marginTop: 16 }}>
          <span className={`oa-pill ${trip.status === "Cancelled" ? "warn" : "ok"}`}>{trip.status}</span>
          {trip.client && <span style={{ fontSize: 13, color: "var(--oa-mist)" }}>For {trip.client}</span>}
        </div>
        {desk && (desk.phone || desk.email) && (
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 20 }}>
            {desk.phone && (
              <a className="oa-btn oa-btn-gold oa-btn-sm" href={`https://wa.me/${desk.phone.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer">
                Message {desk.role === "Your Curator" ? desk.name.split(" ")[0] : "the desk"}
              </a>
            )}
            {desk.phone && (
              <a className="oa-btn oa-btn-ghost oa-btn-sm" href={`tel:${desk.phone.replace(/\s/g, "")}`}>
                Call
              </a>
            )}
          </div>
        )}
      </header>

      {trip.flights.length > 0 && <Flights flights={trip.flights} />}

      {trip.ground.length > 0 && !trip.flights.some((f) => (f.services || []).length > 0) && (
        <section className="oa-panel">
          <h2>Ground transport</h2>
          {trip.ground.map((g, i) => (
            <div className="oa-rowx" key={i}>
              <span style={{ color: "var(--oa-slate)" }}>{g}</span>
              <span />
            </div>
          ))}
        </section>
      )}

      <section className="oa-panel">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
          <h2>Passengers</h2>
          {trip.passengers.length > 0 && (
            <span className="oa-muted">
              {ready} of {trip.passengers.length} ready
            </span>
          )}
        </div>
        {saved && (
          <p role="status" style={{ color: "var(--oa-green)", fontSize: 14, marginBottom: 6 }}>
            {saved}
          </p>
        )}
        {trip.passengers.length === 0 && <p className="oa-muted">Passenger names follow.</p>}
        {trip.passengers.map((p) => (
          <div key={p.index}>
            <div className="oa-rowx" style={{ alignItems: "center" }}>
              <span style={{ color: "var(--oa-slate)" }}>{p.name}</span>
              {p.complete ? (
                <span className="oa-pill ready">Ready</span>
              ) : (
                <button type="button" className="oa-btn oa-btn-line oa-btn-sm" aria-expanded={open === p.index} onClick={() => setOpen(open === p.index ? null : p.index)}>
                  Add passport details
                </button>
              )}
            </div>
            {open === p.index && !p.complete && (
              <PassportForm
                token={token}
                index={p.index}
                name={p.name}
                onDone={() => {
                  setOpen(null);
                  setSaved(`Passport details saved for ${p.name}.`);
                  load();
                }}
              />
            )}
          </div>
        ))}
        <AddPassenger
          token={token}
          flights={trip.flights}
          onDone={(msg) => {
            setSaved(msg);
            load();
          }}
        />
      </section>

      {trip.payment && (
        <section className="oa-panel">
          <h2>Payment</h2>
          <div className="oa-rowx">
            <span>Total</span>
            <b>{money(trip.payment.total, trip.payment.currency)}</b>
          </div>
          <div className="oa-rowx">
            <span>Paid</span>
            <span>{money(trip.payment.paid, trip.payment.currency)}</span>
          </div>
          <div className="oa-rowx">
            <span>Open</span>
            <span>{money(trip.payment.open, trip.payment.currency)}</span>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "flex-end", marginTop: 10 }}>
            {trip.payment.invoices
              .filter((i) => i.open > 0.005 && i.payUrl)
              .map((i) => (
                <a key={i.number} className="oa-btn oa-btn-navy oa-btn-sm" href={i.payUrl}>
                  Pay {i.number} · {money(i.open, trip.payment!.currency)}
                </a>
              ))}
          </div>
        </section>
      )}

      <section className="oa-panel">
        <h2>Documents</h2>
        {trip.documents.map((d, i) => (
          <div className="oa-rowx" key={i}>
            <span style={{ color: "var(--oa-slate)" }}>{d.label}</span>
            <span className={`oa-pill ${d.state === "Open" ? "warn" : d.state === "Paid" || d.state === "Signed" ? "ready" : "info"}`}>{d.state}</span>
          </div>
        ))}
      </section>

      <section className="oa-panel">
        <h2>Your people</h2>
        {trip.contacts.map((c, i) => (
          <div className="oa-rowx stack-sm" key={i}>
            <span style={{ color: "var(--oa-slate)" }}>
              {c.name} <span className="oa-muted">· {c.role}</span>
            </span>
            <span style={{ display: "inline-flex", gap: 14, flexWrap: "wrap", justifyContent: "flex-end" }}>
              {c.phone && (
                <a className="oa-link" href={`tel:${c.phone.replace(/\s/g, "")}`}>
                  Call
                </a>
              )}
              {c.phone && (
                <a className="oa-link" href={`https://wa.me/${c.phone.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              )}
              {c.email && (
                <a className="oa-link" href={`mailto:${c.email}`}>
                  Email
                </a>
              )}
            </span>
          </div>
        ))}
        <p className="oa-muted" style={{ marginTop: 8 }}>
          To change anything, message your Curator or the desk.
        </p>
      </section>

      <p className="oa-muted" style={{ textAlign: "center", margin: "22px 0 0" }}>
        {trip.expiresAt ? `This Folio link is private and expires ${new Date(trip.expiresAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}. ` : "This Folio link is private. "}
        <Link className="oa-link" href="/">
          OrbAero home
        </Link>
      </p>
    </>
  );
}
