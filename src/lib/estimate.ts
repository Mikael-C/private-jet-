import { AIRPORT_COORDS } from "@/data/airportCoords";

/**
 * Indicative price range for the desk chat. Not a quote: the desk prices every trip from live operator offers.
 *
 * Method (same as the booking system's pricing calculator): great-circle distance → block time
 * (distance ÷ cruise speed + 25 min for taxi, climb and descent, at least 1.2 h per flight) × hourly rate,
 * plus about €570 airport and handling fees per flight. Hourly rates are the low and high rates of the
 * category pair in src/data/fleet.ts. When the route is longer than the category can fly non-stop,
 * the next larger category is used.
 */

type Band = { label: string; speed: number; range: number; low: number; high: number };

// Category pairs as the chat names them, smallest first
const BANDS: Band[] = [
  { label: "Light or Midsize jet", speed: 420, range: 1900, low: 4200, high: 5400 },
  { label: "Midsize or Super midsize jet", speed: 440, range: 2000, low: 5400, high: 6800 },
  { label: "Super midsize or Large jet", speed: 460, range: 3200, low: 6500, high: 9500 },
  { label: "Large or Ultra long range jet", speed: 480, range: 6900, low: 9200, high: 14000 },
];

const FEES_PER_FLIGHT = 570;

export function distanceNm(a: [number, number], b: [number, number]) {
  const R = 3440.065;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b[0] - a[0]);
  const dLon = toRad(b[1] - a[1]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * R * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h)));
}

const bandForPax = (pax: number) => (pax <= 3 ? 0 : pax <= 6 ? 1 : pax <= 9 ? 2 : 3);

export type Estimate = {
  category: string;
  distanceNm: number;
  /** block time per flight, minutes */
  minutes: number;
  flights: number;
  low: number;
  high: number;
  /** true when the distance pushed the trip into a larger category than the group size alone */
  upsized: boolean;
};

export function estimateTrip(fromIcao: string, toIcao: string, pax: number, flights: number): Estimate | null {
  const a = AIRPORT_COORDS[fromIcao];
  const b = AIRPORT_COORDS[toIcao];
  if (!a || !b || !(pax > 0)) return null;
  const nm = distanceNm(a, b);
  if (nm < 20) return null;
  const start = bandForPax(pax);
  let i = start;
  while (i < BANDS.length - 1 && nm > BANDS[i].range) i++;
  const band = BANDS[i];
  const minutes = Math.round((nm / band.speed) * 60 + 25);
  const hours = Math.max(minutes / 60, 1.2) * Math.max(1, flights);
  const fees = FEES_PER_FLIGHT * Math.max(1, flights);
  const roundTo = (n: number) => {
    const step = n < 20000 ? 500 : 1000;
    return Math.round(n / step) * step;
  };
  return {
    category: band.label,
    distanceNm: nm,
    minutes,
    flights: Math.max(1, flights),
    low: roundTo(hours * band.low + fees),
    high: roundTo(hours * band.high + fees),
    upsized: i > start,
  };
}

export const euro = (n: number) => `€${Math.round(n).toLocaleString("en-GB")}`;

export const flightTime = (min: number) => {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return h ? `${h} h${m ? ` ${String(m).padStart(2, "0")} min` : ""}` : `${m} min`;
};
