"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { OrbMark, Plane, Restart } from "./Icons";
import { airportsData, searchAirports, type Airport } from "@/data/airports";
import { estimateTrip, euro, flightTime, type Estimate } from "@/lib/estimate";
import { firstName, introduceToCurator, isCuratorCode, normaliseCuratorCode, sendTripRequest, verifyCurator, type TripRequestResult } from "@/lib/orbApi";
import { mailLink, whatsappLink } from "@/lib/site";

/* ─────────────────────────────────────────────────────────────────────────────
   The desk chat. A short, guided conversation; at the end a flight request is
   sent to the booking system (POST /public/request) and lands on the desk's
   "Direct clients" list. A verified Curator code also records an introduction
   for that Curator (POST /public/scan/:code). Nothing is booked online.
   ──────────────────────────────────────────────────────────────────────────── */

type Input = "text" | "airport" | "date" | "number" | "email" | "tel" | "code";

type Answers = Record<string, string>;
type Data = {
  from?: Airport;
  to?: Airport;
  date?: string;
  returnDate?: string;
  pax?: number;
  curatorCode?: string;
  curatorName?: string;
  phone?: string;
  email?: string;
};

type Step = {
  key: string;
  label: string;
  when?: (a: Answers) => boolean;
  q: (a: Answers, d: Data, est: Estimate | null) => string;
  chips?: string[] | ((a: Answers, d: Data) => string[]);
  input?: Input;
  placeholder?: string;
  optional?: boolean;
};

type Msg = { from: "desk" | "you"; text: string; warn?: boolean };

const FLIGHT = (a: Answers) => a.intent === "Plan a flight";
const CURATOR = (a: Answers) => a.intent === "Become a Curator";

// Chips name cities; these are the airports they stand for
const CITY_ICAO: Record<string, string> = {
  Lagos: "DNMM",
  Abuja: "DNAA",
  Accra: "DGAA",
  Dubai: "OMDB",
  London: "EGLF",
  Geneva: "LSGG",
  Johannesburg: "FAOR",
  "New York": "KTEB",
};

const airportLabel = (a: Airport) => `${a.city} · ${a.name} (${a.iata || a.icao})`;
const airportShort = (a: Airport) => `${a.city} (${a.iata || a.icao})`;

const todayISO = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};
const prettyDate = (iso: string) => {
  const d = new Date(`${iso}T12:00:00Z`);
  return isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
};
const daysUntil = (iso: string) => Math.round((new Date(`${iso}T12:00:00Z`).getTime() - new Date(`${todayISO()}T12:00:00Z`).getTime()) / 86400000);

const STEPS: Step[] = [
  { key: "intent", label: "Enquiry", q: () => "Good day, and welcome to OrbAero. How can we help you today?", chips: ["Plan a flight", "Become a Curator"] },

  // Flight
  { key: "from", label: "From", when: FLIGHT, q: () => "Wonderful. Where will you be flying from?", chips: ["Lagos", "Abuja", "Accra", "Dubai", "London"], input: "airport", placeholder: "City or airport" },
  { key: "to", label: "To", when: FLIGHT, q: () => "And where would you like to go?", chips: (_a, d) => ["London", "Dubai", "Geneva", "Johannesburg", "New York"].filter((c) => CITY_ICAO[c] !== d.from?.icao), input: "airport", placeholder: "City or airport" },
  { key: "trip", label: "Trip", when: FLIGHT, q: () => "Will this be one way, or do you need a return?", chips: ["One way", "Return", "Multi-leg"] },
  { key: "when", label: "Departure", when: FLIGHT, q: () => "When would you like to depart?", input: "date", placeholder: "Departure date" },
  { key: "back", label: "Return", when: (a) => FLIGHT(a) && a.trip === "Return", q: () => "And when would you like to fly back?", input: "date", placeholder: "Return date" },
  { key: "flex", label: "Timing", when: FLIGHT, q: () => "How fixed is that timing?", chips: ["Fixed", "A day either way", "Quite flexible"] },
  { key: "pax", label: "Passengers", when: FLIGHT, q: () => "How many passengers will be travelling?", chips: ["1", "2", "3", "4", "5", "6", "8", "10"], input: "number", placeholder: "Number of passengers" },
  { key: "who", label: "Flying for", when: FLIGHT, q: () => "And who is the flight for?", chips: ["Myself", "Someone I assist", "My company", "Still deciding"] },
  { key: "exp", label: "Experience", when: FLIGHT, q: () => "Have you flown privately before?", chips: ["Yes, regularly", "Once or twice", "This would be my first time"] },
  {
    key: "range",
    label: "Budget fit",
    when: FLIGHT,
    q: (a, d, est) => {
      const route = `${d.from ? d.from.city : a.from} to ${d.to ? d.to.city : a.to}`;
      if (!est) {
        return `Thank you. For ${a.pax} passenger${a.pax === "1" ? "" : "s"} from ${route}, our desk will price the right aircraft from live operator offers. Is a private charter in the range you had in mind?`;
      }
      const trip = est.flights > 1 ? "The return trip" : "One way";
      return `Thank you. For ${a.pax} passenger${a.pax === "1" ? "" : "s"} from ${route} (about ${flightTime(est.minutes)} in the air), a ${est.category} is the usual fit. ${trip} typically sits around ${euro(est.low)} – ${euro(est.high)}, depending on aircraft and date. Does that fit what you had in mind?`;
    },
    chips: ["Yes, that works", "I had a lower figure in mind", "Just exploring for now"],
  },
  { key: "curator", label: "Curator", when: FLIGHT, q: () => "Were you introduced to us by a Curator?", chips: ["Yes, I have a code", "No"] },
  { key: "code", label: "Curator code", when: (a) => FLIGHT(a) && a.curator === "Yes, I have a code", q: () => "Please share their code, so they can look after you personally.", input: "code", placeholder: "e.g. AB-7Q4M", chips: ["Continue without a code"] },

  // Curator applicants
  { key: "base", label: "Based in", when: CURATOR, q: () => "Lovely to hear. Where are you based?", chips: ["Lagos", "Abuja", "Accra", "Dubai", "London"], input: "text", placeholder: "City" },
  { key: "circle", label: "Network", when: CURATOR, q: () => "Who do you most often move among?", chips: ["Business leaders", "Family offices", "Public sector", "Creative and sport", "A mix"] },
  { key: "arranged", label: "Arranged flights", when: CURATOR, q: () => "Have you helped anyone arrange a private flight before?", chips: ["Yes, often", "Once or twice", "Not yet"] },

  // Everyone
  { key: "name", label: "Name", q: () => "Thank you. What name should we use for you?", input: "text", placeholder: "Your full name" },
  { key: "channel", label: "Reach me by", q: (a) => `Pleased to meet you, ${a.name.split(" ")[0]}. How would you like us to reach you?`, chips: ["WhatsApp", "Phone call", "Email"] },
  { key: "phone", label: "Number", when: (a) => a.channel !== "Email", q: () => "Your number, with country code, please.", input: "tel", placeholder: "+234 800 000 0000" },
  {
    key: "email",
    label: "Email",
    when: (a) => FLIGHT(a) || a.channel === "Email",
    q: (a) => (a.channel === "Email" ? "Your email address, please." : "And an email address, for your offer and Folio link."),
    input: "email",
    placeholder: "name@example.com",
  },
  { key: "notes", label: "Notes", when: FLIGHT, optional: true, q: () => "Anything else the desk should know? Luggage, pets, a preferred time of day…", chips: ["No, that's everything"], input: "text", placeholder: "Add a note" },
];

const isLive = (s: Step, a: Answers) => !s.when || s.when(a);
const nextLive = (from: number, a: Answers) => {
  let n = from;
  while (n < STEPS.length && !isLive(STEPS[n], a)) n++;
  return n;
};

type Phase = "asking" | "sending" | "done" | "failed";

export default function DeskChat() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [data, setData] = useState<Data>({});
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "desk", text: STEPS[0].q({}, {}, null) }]);
  const [typing, setTyping] = useState(false);
  const [phase, setPhase] = useState<Phase>("asking");
  const [result, setResult] = useState<TripRequestResult | null>(null);
  const [draft, setDraft] = useState("");
  const [inputErr, setInputErr] = useState("");
  const [highlight, setHighlight] = useState(0);
  const [suggestOpen, setSuggestOpen] = useState(false);

  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);
  const touched = useRef(false);
  const busy = useRef(false);

  const current = STEPS[step] as Step | undefined;
  const est = useMemo(() => {
    if (!data.from || !data.to || !data.pax) return null;
    return estimateTrip(data.from.icao, data.to.icao, data.pax, answers.trip === "Return" ? 2 : 1);
  }, [data.from, data.to, data.pax, answers.trip]);

  const later = (fn: () => void, ms: number) => {
    const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const id = window.setTimeout(fn, reduce ? Math.min(ms, 250) : ms);
    timers.current.push(id);
  };
  useEffect(() => () => timers.current.forEach((t) => clearTimeout(t)), []);

  // Keep the newest message in view — inside the chat only, never scrolling the page
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: touched.current ? "smooth" : "auto" });
  }, [msgs, typing, phase]);

  // Focus the answer field when a typed answer is expected (after the visitor has started)
  useEffect(() => {
    if (!typing && touched.current && phase === "asking" && current?.input && inputRef.current) {
      inputRef.current.focus({ preventScroll: true });
    }
  }, [typing, step, phase, current]);

  const say = (m: Msg) => setMsgs((list) => [...list, m]);

  /* ─── Sending the request ─────────────────────────────── */
  const send = useCallback(
    async (a: Answers, d: Data) => {
      setPhase("sending");
      setTyping(true);
      if (CURATOR(a)) {
        // There is no Curator application endpoint: the visitor sends their details with one tap
        later(() => {
          setTyping(false);
          setPhase("done");
          say({
            from: "desk",
            text: `Thank you, ${firstName(a.name)}. Tap below to send your details to our Curator team — they'll reply personally by ${(a.channel || "WhatsApp").toLowerCase()}.`,
          });
        }, 900);
        return;
      }

      const legs = [{ from: d.from!.icao, to: d.to!.icao, date: d.date!, pax: d.pax! }];
      if (a.trip === "Return" && d.returnDate) legs.push({ from: d.to!.icao, to: d.from!.icao, date: d.returnDate, pax: d.pax! });

      const soon = d.date ? daysUntil(d.date) <= 31 : false;
      const priority =
        a.range === "Just exploring for now" ? "Slower lane (just exploring)" : d.phone && a.range === "Yes, that works" && soon ? "Reply first (number given, budget fits, departs within a month)" : "Standard";
      const notes = [
        "Sent from the website desk chat.",
        a.trip === "Multi-leg" ? "Trip: multi-leg. Only the first flight is entered; please collect the further legs." : "",
        `Timing: ${a.flex || "—"}`,
        `Flying for: ${a.who || "—"}`,
        `Flown privately before: ${a.exp || "—"}`,
        est ? `Indicative range shown: ${euro(est.low)} – ${euro(est.high)} (${est.category}). Answer: ${a.range}` : `Budget fit: ${a.range || "—"}`,
        d.curatorCode ? `Curator code: ${d.curatorCode}${d.curatorName ? ` (${d.curatorName})` : ""}` : a.curator === "Yes, I have a code" ? "Says a Curator introduced them; no valid code given." : "",
        `Preferred contact: ${a.channel}${d.phone ? ` · ${d.phone}` : ""}`,
        a.notes && a.notes !== "No, that's everything" ? `Client note: ${a.notes}` : "",
        `Suggested priority: ${priority}`,
      ]
        .filter(Boolean)
        .join("\n");

      try {
        const res = await sendTripRequest({
          name: a.name,
          email: d.email || "",
          phone: d.phone || "",
          category: est?.category || "",
          notes,
          legs,
          origin: window.location.origin,
          website: "",
        });
        if (d.curatorCode) {
          // Credits the Curator and tells them; the request already reached the desk, so this is best effort
          introduceToCurator(d.curatorCode, {
            name: a.name,
            phone: d.phone || "",
            email: d.email || "",
            need: `Website request ${res.requestNumber}: ${legs.map((l) => `${l.from} → ${l.to} ${l.date}`).join(", ")} · ${d.pax} pax`,
          }).catch(() => undefined);
        }
        setResult(res);
        setTyping(false);
        setPhase("done");
        const how = (a.channel || "WhatsApp").toLowerCase();
        say({
          from: "desk",
          text: d.curatorCode
            ? `Thank you, ${firstName(a.name)}. Everything is noted under ${res.requestNumber}. ${d.curatorName || "Your Curator"} will take it from here and reach you by ${how} shortly. Every booking is arranged personally, never online.`
            : `Thank you, ${firstName(a.name)}. Everything is noted under ${res.requestNumber}. A person from our desk will take it from here and reach you by ${how} — we aim for within 30 minutes. Every booking is arranged personally, never online.`,
        });
      } catch (err) {
        setTyping(false);
        setPhase("failed");
        say({ from: "desk", warn: true, text: `I couldn't send your request just now. ${(err as Error).message} Your answers are kept — try again, or reach the desk directly below.` });
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [est]
  );

  /* ─── Answering a step ────────────────────────────────── */
  const advance = (a: Answers, d: Data, from: number, preface?: Msg) => {
    const n = nextLive(from + 1, a);
    setTyping(true);
    later(() => {
      setTyping(false);
      if (preface) say(preface);
      if (n < STEPS.length) {
        setStep(n);
        const e = n === STEPS.findIndex((s) => s.key === "range") && d.from && d.to && d.pax ? estimateTrip(d.from.icao, d.to.icao, d.pax, a.trip === "Return" ? 2 : 1) : null;
        say({ from: "desk", text: STEPS[n].q(a, d, e) });
        busy.current = false;
      } else {
        setStep(n);
        busy.current = false;
        send(a, d);
      }
    }, 950);
  };

  const answer = async (raw: string, fromChip = false) => {
    if (!current || typing || phase !== "asking" || busy.current) return;
    touched.current = true;
    const v = raw.trim();
    if (!v) return;
    const a = { ...answers };
    const d = { ...data };
    let shown = v;
    let preface: Msg | undefined;

    switch (current.key) {
      case "from":
      case "to": {
        let ap: Airport | undefined;
        if (fromChip && CITY_ICAO[v]) ap = airportsData.find((x) => x.icao === CITY_ICAO[v]);
        if (!ap) ap = suggestions.find((s) => airportLabel(s) === v) || suggestions[highlight] || suggestions[0];
        if (!ap) {
          setInputErr("Choose an airport from the list — try a city name or a 3- or 4-letter code.");
          return;
        }
        if (current.key === "to" && d.from && ap.icao === d.from.icao) {
          setInputErr("That's where you're flying from. Choose a different destination.");
          return;
        }
        d[current.key] = ap;
        shown = airportShort(ap);
        break;
      }
      case "when":
      case "back": {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) {
          setInputErr("Choose a date.");
          return;
        }
        const min = current.key === "back" ? d.date || todayISO() : todayISO();
        if (v < min) {
          setInputErr(current.key === "back" ? "The return can't be before you depart." : "Choose a date from today on.");
          return;
        }
        if (current.key === "when") {
          d.date = v;
          if (d.returnDate && d.returnDate < v) d.returnDate = undefined;
        } else d.returnDate = v;
        shown = prettyDate(v);
        break;
      }
      case "pax": {
        const n = Math.floor(Number(v));
        if (!(n >= 1 && n <= 99)) {
          setInputErr("Enter a number of passengers from 1 to 99.");
          return;
        }
        d.pax = n;
        shown = String(n);
        break;
      }
      case "code": {
        if (v === "Continue without a code") {
          a.curator = "Yes, I have a code";
          d.curatorCode = undefined;
          d.curatorName = undefined;
          shown = "Without a code";
          break;
        }
        const code = normaliseCuratorCode(v);
        if (!isCuratorCode(code)) {
          setInputErr("Curator codes look like AB-7Q4M.");
          return;
        }
        busy.current = true;
        say({ from: "you", text: code });
        setDraft("");
        setInputErr("");
        setTyping(true);
        try {
          const res = await verifyCurator(code);
          d.curatorCode = code;
          d.curatorName = firstName(res.curator.name);
          a.code = `${code} · ${d.curatorName}`;
          setAnswers(a);
          setData(d);
          setTyping(false);
          advance(a, d, step, { from: "desk", text: `Thank you. ${d.curatorName} is a verified OrbAero Curator and will look after you personally.` });
        } catch (err) {
          setTyping(false);
          busy.current = false;
          const status = (err as { status?: number }).status;
          say({
            from: "desk",
            warn: true,
            text: status === 404 ? "I can't find a Curator with that code — codes change after every scan. Please check it, or continue without one." : `I couldn't check that code just now. ${(err as Error).message}`,
          });
        }
        return;
      }
      case "name": {
        if (v.length < 2 || /[<>{}]/.test(v)) {
          setInputErr("Please enter your name.");
          return;
        }
        shown = v.replace(/\s+/g, " ");
        break;
      }
      case "phone": {
        const digits = v.replace(/[^\d]/g, "");
        if (digits.length < 7 || digits.length > 15 || !/^\+?[\d\s().-]+$/.test(v)) {
          setInputErr("Enter your number with its country code, e.g. +234 800 000 0000.");
          return;
        }
        d.phone = v.replace(/\s+/g, " ");
        shown = d.phone;
        break;
      }
      case "email": {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
          setInputErr("Please check the email address.");
          return;
        }
        d.email = v.toLowerCase();
        shown = d.email;
        break;
      }
      case "base":
      case "notes": {
        if (v.length > 600) {
          setInputErr("Please keep it under 600 characters.");
          return;
        }
        break;
      }
    }

    busy.current = true;
    a[current.key] = shown;
    setAnswers(a);
    setData(d);
    setDraft("");
    setInputErr("");
    setSuggestOpen(false);
    say({ from: "you", text: shown });
    advance(a, d, step, preface);
  };

  const restart = (intent?: string) => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
    busy.current = false;
    setStep(0);
    setAnswers({});
    setData({});
    setTyping(false);
    setPhase("asking");
    setResult(null);
    setDraft("");
    setInputErr("");
    setMsgs([{ from: "desk", text: STEPS[0].q({}, {}, null) }]);
    if (intent) {
      touched.current = true;
      const a = { intent };
      setAnswers(a);
      setMsgs([{ from: "desk", text: STEPS[0].q({}, {}, null) }, { from: "you", text: intent }]);
      busy.current = true;
      advance(a, {}, 0);
    }
  };

  // "Start a conversation" in the Curators section opens the chat on the Curator path
  useEffect(() => {
    const onStart = (e: Event) => restart((e as CustomEvent<string>).detail);
    window.addEventListener("oa-chat-start", onStart);
    return () => window.removeEventListener("oa-chat-start", onStart);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ─── Airport suggestions ─────────────────────────────── */
  const suggestions = useMemo(() => {
    if (current?.input !== "airport" || !draft.trim()) return [] as Airport[];
    return searchAirports(draft, 6).filter((x) => !(current.key === "to" && data.from && x.icao === data.from.icao));
  }, [draft, current, data.from]);
  useEffect(() => setHighlight(0), [draft]);

  const onInputKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (current?.input !== "airport" || !suggestions.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSuggestOpen(true);
      setHighlight((h) => (h + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => (h - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === "Escape") {
      setSuggestOpen(false);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    answer(draft);
  };

  /* ─── Derived view ────────────────────────────────────── */
  const liveSteps = STEPS.filter((s) => isLive(s, { intent: "Plan a flight", ...answers }));
  const pct = phase === "done" || step >= STEPS.length ? 100 : Math.round((Math.max(0, liveSteps.indexOf(current as Step)) / liveSteps.length) * 100);
  const chips = current && phase === "asking" && !typing ? (typeof current.chips === "function" ? current.chips(answers, data) : current.chips) || [] : [];
  const showInput = Boolean(current?.input) && phase === "asking" && !typing;
  const isCurator = CURATOR(answers);

  const summary = STEPS.filter((s) => answers[s.key] && s.key !== "intent" && !(s.key === "notes" && answers.notes === "No, that's everything")).map((s) => ({ k: s.label, v: answers[s.key] }));
  if (result?.requestNumber) summary.unshift({ k: "Reference", v: result.requestNumber });

  const handoffText = isCurator
    ? `Hello OrbAero, I'd like to become a Curator.\nName: ${answers.name}\nBased in: ${answers.base}\nNetwork: ${answers.circle}\nArranged private flights: ${answers.arranged}\nReach me by: ${answers.channel}${data.phone ? ` (${data.phone})` : ""}${data.email ? ` · ${data.email}` : ""}`
    : `Hello OrbAero, this is ${answers.name}. My request reference is ${result?.requestNumber || ""}.`;

  const inputType = current?.input === "date" ? "date" : current?.input === "number" ? "number" : current?.input === "email" ? "email" : current?.input === "tel" ? "tel" : "text";
  const minDate = current?.key === "back" ? data.date || todayISO() : todayISO();

  return (
    <div className="oa-chat">
      <div className="oa-chat-head">
        <div className="oa-chat-who">
          <span className="oa-chat-avatar">
            <OrbMark size={24} />
          </span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 15.5 }}>OrbAero desk</div>
            <div className="oa-chat-status">
              <i aria-hidden="true" />A person reads every request
            </div>
          </div>
          <button type="button" className="oa-icon-btn" onClick={() => restart()} aria-label="Start over">
            <Restart />
          </button>
        </div>
        <div className="oa-progress" role="progressbar" aria-label="Request progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
          <i />
          <b style={{ width: `${pct}%` }} />
          <span style={{ left: `${pct}%` }}>
            <Plane size={20} />
          </span>
        </div>
      </div>

      <div ref={logRef} className="oa-chat-log" role="log" aria-live="polite" aria-relevant="additions">
        {msgs.map((m, k) => (
          <div key={k} className={`oa-bubble ${m.from}${m.warn ? " warn" : ""}`}>
            {m.text}
          </div>
        ))}
        {typing && (
          <div className="oa-typing" aria-label={phase === "sending" ? "Sending your request" : "Desk is typing"}>
            <i />
            <i />
            <i />
          </div>
        )}
        {phase === "done" && (
          <div className="oa-summary">
            <div className="ttl">{isCurator ? "YOUR CURATOR ENQUIRY" : "YOUR TRIP REQUEST"}</div>
            {summary.map((r) => (
              <div className="row" key={r.k}>
                <span>{r.k}</span>
                <span>{r.v}</span>
              </div>
            ))}
            <div className="next">{isCurator ? "Next: a conversation with our Curator team" : data.curatorCode ? "Next: your Curator takes over" : "Next: our desk takes over"}</div>
            <div className="links">
              {result?.checkoutUrl && result.deposit && (
                <>
                  <a className="oa-btn oa-btn-gold" href={result.checkoutUrl}>
                    Secure your request · {euro(result.deposit.amount)} deposit
                  </a>
                  <p style={{ fontSize: 12, color: "var(--oa-mist)", margin: 0 }}>Optional. The deposit is {result.deposit.terms}</p>
                </>
              )}
              <a className={`oa-btn ${result?.checkoutUrl ? "oa-btn-ghost" : "oa-btn-gold"}`} href={whatsappLink(handoffText)} target="_blank" rel="noopener noreferrer">
                {isCurator ? "Send on WhatsApp" : data.curatorCode ? "Message the desk on WhatsApp" : "Continue with the desk on WhatsApp"}
              </a>
              <a className="oa-btn oa-btn-ghost" href={mailLink(isCurator ? "Becoming an OrbAero Curator" : `Trip request ${result?.requestNumber || ""}`, handoffText)}>
                {isCurator ? "Send by email" : "Prefer email?"}
              </a>
            </div>
          </div>
        )}
      </div>

      <div className="oa-chat-foot">
        {phase === "failed" && (
          <div className="oa-chips">
            <button type="button" className="oa-chip" onClick={() => send(answers, data)}>
              Try again
            </button>
            <a className="oa-chip" style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }} href={whatsappLink(`Hello OrbAero, this is ${answers.name}. I'd like a quote: ${data.from ? airportShort(data.from) : ""} to ${data.to ? airportShort(data.to) : ""}, ${data.date || ""}, ${data.pax || ""} passengers.`)} target="_blank" rel="noopener noreferrer">
              WhatsApp the desk
            </a>
          </div>
        )}
        {chips.length > 0 && (
          <div className="oa-chips">
            {chips.map((c, k) => (
              <button key={c} type="button" className="oa-chip" style={{ animationDelay: `${k * 40}ms` }} onClick={() => answer(c, true)}>
                {c}
              </button>
            ))}
          </div>
        )}
        {showInput && current && (
          <form className="oa-composer" onSubmit={submit} noValidate>
            <label htmlFor="oa-chat-input" className="oa-sr">
              {current.placeholder || "Your answer"}
            </label>
            <input
              ref={inputRef}
              id="oa-chat-input"
              key={current.key}
              className="oa-input"
              type={inputType}
              inputMode={current.input === "number" ? "numeric" : current.input === "tel" ? "tel" : current.input === "email" ? "email" : undefined}
              min={current.input === "date" ? minDate : current.input === "number" ? 1 : undefined}
              max={current.input === "number" ? 99 : undefined}
              value={draft}
              placeholder={current.placeholder}
              autoComplete={current.key === "name" ? "name" : current.key === "email" ? "email" : current.key === "phone" ? "tel" : "off"}
              spellCheck={current.input === "text"}
              onChange={(e) => {
                setDraft(current.input === "code" ? e.target.value.toUpperCase() : e.target.value);
                setSuggestOpen(true);
                if (inputErr) setInputErr("");
              }}
              onFocus={() => {
                touched.current = true;
                setSuggestOpen(true);
              }}
              onBlur={() => window.setTimeout(() => setSuggestOpen(false), 150)}
              onKeyDown={onInputKey}
              role={current.input === "airport" ? "combobox" : undefined}
              aria-expanded={current.input === "airport" ? suggestOpen && suggestions.length > 0 : undefined}
              aria-controls={current.input === "airport" ? "oa-airport-list" : undefined}
              aria-activedescendant={current.input === "airport" && suggestOpen && suggestions[highlight] ? `oa-ap-${suggestions[highlight].icao}` : undefined}
              aria-invalid={Boolean(inputErr)}
              aria-describedby={inputErr ? "oa-chat-err" : undefined}
            />
            {current.input === "airport" && suggestOpen && suggestions.length > 0 && (
              <ul className="oa-suggest" id="oa-airport-list" role="listbox" aria-label="Airports">
                {suggestions.map((s, k) => (
                  <li key={s.id} role="presentation">
                    <button
                      type="button"
                      id={`oa-ap-${s.icao}`}
                      role="option"
                      aria-selected={k === highlight}
                      tabIndex={-1}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => answer(airportLabel(s))}
                    >
                      <span>
                        {s.city}
                        <small>
                          {s.name} · {s.country}
                        </small>
                      </span>
                      <code>{s.iata || s.icao}</code>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <button type="submit" className="oa-send" aria-label="Send" disabled={!draft.trim()}>
              <Plane size={18} />
            </button>
          </form>
        )}
        {inputErr && (
          <p className="oa-chat-err" id="oa-chat-err" role="alert">
            {inputErr}
          </p>
        )}
        {phase === "done" && <p className="oa-chat-note">{isCurator ? "Your details go to a person, never a mailing list." : "This conversation is now with a person."}</p>}
      </div>
    </div>
  );
}
