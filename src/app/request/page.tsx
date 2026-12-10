import type { Metadata } from "next";
import { Suspense } from "react";
import DepositReturn from "./DepositReturn";

export const metadata: Metadata = {
  title: "Your request · OrbAero",
  robots: { index: false, follow: false },
};

/** Stripe sends the client here after the booking-deposit checkout (success and cancel). */
export default function RequestPage() {
  return (
    <div className="oa oa-page">
      <div className="oa-wrap">
        <Suspense fallback={<div className="oa-skel" style={{ height: 280, maxWidth: 560, margin: "0 auto" }} />}>
          <DepositReturn />
        </Suspense>
      </div>
    </div>
  );
}
