import Link from "next/link";
import { SITE, prettyPhone, whatsappLink } from "@/lib/site";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="oa oa-footer">
      <div className="oa-wrap">
        <div className="oa-footer-grid">
          <div className="oa-footer-col" style={{ gap: 12 }}>
            <span style={{ fontFamily: "var(--oa-serif)", fontSize: 32, color: "var(--oa-sand)", lineHeight: 1 }}>OrbAero</span>
            <span style={{ fontFamily: "var(--oa-serif)", fontStyle: "italic", fontSize: 21, color: "var(--oa-gold)" }}>Let&rsquo;s Fly.</span>
          </div>
          <div className="oa-footer-col">
            <h4>FLY</h4>
            <Link href="/#enquire">Begin a journey</Link>
            <Link href="/#fleet">Aircraft categories</Link>
            <Link href="/#folio">Your OrbAero Folio</Link>
          </div>
          <div className="oa-footer-col">
            <h4>PARTNER</h4>
            <Link href="/#curators">Become a Curator</Link>
            <Link href="/#verify">Verify a Curator</Link>
            <Link href="/#founder">About OrbAero</Link>
          </div>
          <div className="oa-footer-col">
            <h4>CONTACT</h4>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              WhatsApp {prettyPhone(SITE.whatsapp)}
            </a>
            {(SITE.linkedin || SITE.instagram) && (
              <span style={{ display: "flex", gap: 14 }}>
                {SITE.linkedin && (
                  <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                )}
                {SITE.instagram && (
                  <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">
                    Instagram
                  </a>
                )}
              </span>
            )}
          </div>
        </div>
        <div className="oa-footer-base">
          <span>© {year} OrbAero GmbH, Linz, Austria. OrbAero arranges charter flights operated by certified air operators.</span>
          <span>Privacy · Terms · Cookies · Imprint</span>
        </div>
      </div>
    </footer>
  );
}
