import type { SVGProps } from "react";

/** The jet silhouette used across the site (nose to the right). */
export const PLANE_PATH = "M21 12c0-.6-.5-1-1-1h-5L10 3H8l2.5 8H6L4.5 9H3l1 3-1 3h1.5L6 13h4.5L8 21h2l5-8h5c.5 0 1-.4 1-1z";

export function Plane({ size = 24, ...rest }: { size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...rest}>
      <path fill="currentColor" d={PLANE_PATH} />
    </svg>
  );
}

/** OrbAero mark: an open orbit with a dotted return path and a gold point where it meets. */
export function OrbMark({ size = 34, tone = "light" }: { size?: number; tone?: "light" | "gold" }) {
  const main = tone === "gold" ? "#B6924F" : "#EFE9DF";
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <path d="M30 9.5A14 14 0 1 0 30 30.5" fill="none" stroke={main} strokeWidth={2.4} strokeLinecap="round" />
      <path d="M30 30.5C38 26 39 15 30 9.5" fill="none" stroke="#B6924F" strokeWidth={1.8} strokeDasharray="2.5 3" strokeLinecap="round" />
      <circle cx="30" cy="9.5" r="2.2" fill="#B6924F" />
    </svg>
  );
}

export function Check({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#FFFFFF" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Restart({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {open ? (
        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" />
      ) : (
        <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" />
      )}
    </svg>
  );
}
