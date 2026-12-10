"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { checkDeposit, type DepositCheck } from "@/lib/orbApi";
import { whatsappLink } from "@/lib/site";
import { euro } from "@/lib/estimate";

export default function DepositReturn() {
  const q = useSearchParams();
  const ref = q.get("ref") || "";
  const k = q.get("k") || "";
  const paidParam = q.get("paid");
  const [state, setState] = useState<{ loading: boolean; data?: DepositCheck; error?: string }>({ loading: true });

  useEffect(() => {
    if (!ref || !k) {
      setState({ loading: false, error: "This page needs the link from your payment. Your request itself has already reached our desk." });
      return;
    }
    let alive = true;
    checkDeposit(ref, k)
      .then((data) => alive && setState({ loading: false, data }))
      .catch((e) => alive && setState({ loading: false, error: (e as Error).message }));
    return () => {
      alive = false;
    };
  }, [ref, k]);

  if (state.loading) return <div className="oa-skel" style={{ height: 280, maxWidth: 560, margin: "0 auto" }} aria-busy="true" aria-label="Checking your payment" />;

  const dep = state.data?.deposit;
  const paid = dep?.status === "paid";
  const title = state.error ? "Your request is with our desk." : paid ? "Deposit received. Thank you." : paidParam === "0" ? "No payment was taken." : "Your payment is being confirmed.";
  const text = state.error
    ? state.error
    : paid
      ? `We've recorded your ${euro(dep!.amount)} booking deposit on ${state.data!.requestNumber}. It is credited against your charter price. A person from our desk will be in touch shortly with your options.`
      : paidParam === "0"
        ? `That's fine — the deposit is optional. Your request ${state.data?.requestNumber || ""} is with our desk, and a person will be in touch shortly.`
        : "Your bank hasn't confirmed the payment to us yet. This usually takes a moment; refresh this page shortly. Your request is safely with our desk either way.";

  return (
    <div className="oa-center-card">
      <p className="oa-eyebrow">{state.data?.requestNumber || ref || "Your request"}</p>
      <h1>{title}</h1>
      {state.data?.route && (
        <p className="oa-mono" style={{ fontSize: 14, color: "var(--oa-gold-deep)", marginBottom: 12 }}>
          {state.data.route}
        </p>
      )}
      <p className="oa-lede" style={{ fontSize: 16 }}>
        {text}
      </p>
      <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginTop: 26 }}>
        <a className="oa-btn oa-btn-navy" href={whatsappLink(`Hello OrbAero, my request reference is ${state.data?.requestNumber || ref}.`)} target="_blank" rel="noopener noreferrer">
          Message the desk
        </a>
        <Link className="oa-btn oa-btn-line" href="/">
          Back to OrbAero
        </Link>
      </div>
    </div>
  );
}
