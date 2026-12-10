import type { Metadata } from "next";
import FolioView from "./FolioView";

export const metadata: Metadata = {
  title: "Your Folio · OrbAero",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function FolioPage({ params }: { params: { token: string } }) {
  return (
    <div className="oa oa-page">
      <div className="oa-folio">
        <FolioView token={params.token} />
      </div>
    </div>
  );
}
