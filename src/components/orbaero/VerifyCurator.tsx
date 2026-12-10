"use client";

import { useState, type FormEvent } from "react";
import Reveal from "./Reveal";
import { Check } from "./Icons";
import { firstName, isCuratorCode, normaliseCuratorCode, verifyCurator } from "@/lib/orbApi";

type State = { kind: "idle" } | { kind: "busy" } | { kind: "ok"; name: string; tier: string } | { kind: "bad"; message: string };

export default function VerifyCurator() {
  const [code, setCode] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const c = normaliseCuratorCode(code);
    if (!isCuratorCode(c)) {
      setState({ kind: "bad", message: "Curator codes look like AB-7Q4M: two letters, a dash, then four letters or numbers." });
      return;
    }
    setState({ kind: "busy" });
    try {
      const res = await verifyCurator(c);
      setState({ kind: "ok", name: firstName(res.curator.name), tier: res.curator.tier });
    } catch (err) {
      const status = (err as { status?: number }).status;
      setState({
        kind: "bad",
        message: status === 404 ? "We can't find a Curator with that code. Codes change after every scan — ask them to show you their card again." : (err as Error).message,
      });
    }
  };

  return (
    <section id="verify" className="oa-section" style={{ background: "var(--oa-sand)" }}>
      <Reveal className="oa-wrap" style={{ maxWidth: 880, textAlign: "center" }}>
        <p className="oa-eyebrow">Verify a Curator</p>
        <h2 style={{ margin: "14px 0", fontSize: "clamp(38px, 5vw, 52px)", lineHeight: 1.05 }}>Someone introduced you? Check them here.</h2>
        <p style={{ margin: "0 auto 30px", maxWidth: 560, fontSize: 16, lineHeight: 1.6, color: "var(--oa-text-2)" }}>
          Enter the code on their card. We show only their first name and whether they are verified.
        </p>
        <form onSubmit={submit} style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }} noValidate>
          <label htmlFor="oa-code" className="oa-sr">
            Curator code
          </label>
          <input
            id="oa-code"
            className="oa-input oa-mono"
            value={code}
            onChange={(e) => {
              setCode(e.target.value.toUpperCase());
              if (state.kind !== "busy") setState({ kind: "idle" });
            }}
            placeholder="Curator code"
            maxLength={8}
            autoComplete="off"
            spellCheck={false}
            style={{ flex: "0 1 320px", letterSpacing: "0.1em", textTransform: "uppercase" }}
            aria-describedby="oa-code-result"
          />
          <button type="submit" className="oa-btn oa-btn-navy" disabled={state.kind === "busy" || !code.trim()}>
            {state.kind === "busy" ? "Checking…" : "Verify"}
          </button>
        </form>
        <div id="oa-code-result" aria-live="polite">
          {state.kind === "ok" && (
            <div className="oa-verify-ok" role="status">
              <span className="tick">
                <Check />
              </span>
              <span style={{ fontSize: 17 }}>
                <strong>{state.name}</strong> · Verified OrbAero {state.tier && state.tier !== "Founding" ? `${state.tier} ` : ""}Curator
              </span>
            </div>
          )}
          {state.kind === "bad" && (
            <p className="oa-err on-light" style={{ marginTop: 18 }}>
              {state.message}
            </p>
          )}
        </div>
      </Reveal>
    </section>
  );
}
