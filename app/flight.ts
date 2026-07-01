import type { Airport } from "./airports";

export function haversineKm(a: Airport, b: Airport) {
  const R = 6371;
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLon = (b.lon - a.lon) * rad;
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

// Rough airliner model: ~850 km/h cruise plus a taxi/climb/descent buffer,
// rounded to 5 minutes. Close enough for an "estimated" label.
export function estimateMinutes(km: number) {
  return Math.round(((km / 850 + 0.5) * 60) / 5) * 5;
}

// Flight number / seat / gate are theater, but they should be stable per
// route rather than reshuffling on every render — derive them from a hash.
export function ticketBits(from: string, to: string) {
  let h = 7;
  for (const c of from + to) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return {
    flight: `AK ${100 + (h % 900)}`,
    seat: `${3 + (h % 40)}${"ABCDEF"[(h >>> 3) % 6]}`,
    gate: `${"ABCD"[(h >>> 5) % 4]}${1 + ((h >>> 7) % 14)}`,
  };
}

// Wall-clock time at the destination when a flight of `minutes` landing
// there would arrive, formatted for its real timezone.
export function arrivalLocal(to: Airport, minutes: number) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: to.tz,
    }).format(new Date(Date.now() + minutes * 60000));
  } catch {
    return "";
  }
}
