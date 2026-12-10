/** Contact details shown on the site. Set them in .env.local; the defaults are the current Orbelo details. */
export const SITE = {
  name: "OrbAero",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "charter@orbelo.com",
  /** international format, digits only after the + (used for wa.me and tel: links) */
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+447010452726").replace(/[^\d+]/g, ""),
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
};

/** "+447010452726" → "+44 7010 452726" (readable, not a full national format) */
export function prettyPhone(p: string) {
  const d = p.replace(/[^\d]/g, "");
  if (d.startsWith("44") && d.length === 12) return `+44 ${d.slice(2, 6)} ${d.slice(6)}`;
  if (d.startsWith("234") && d.length === 13) return `+234 ${d.slice(3, 6)} ${d.slice(6, 9)} ${d.slice(9)}`;
  return `+${d}`;
}

export const whatsappLink = (text?: string) => `https://wa.me/${SITE.whatsapp.replace(/[^\d]/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const mailLink = (subject?: string, body?: string) => {
  const q = new URLSearchParams();
  if (subject) q.set("subject", subject);
  if (body) q.set("body", body);
  const s = q.toString().replace(/\+/g, "%20");
  return `mailto:${SITE.email}${s ? `?${s}` : ""}`;
};
