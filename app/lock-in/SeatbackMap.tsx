"use client";

import { useMemo } from "react";
import {
  geoGraticule10,
  geoInterpolate,
  geoNaturalEarth1,
  geoPath,
} from "d3-geo";
import { feature } from "topojson-client";
import land110 from "world-atlas/land-110m.json";
import type { Airport } from "../airports";
import styles from "./SeatbackMap.module.css";

const W = 800;
const H = 420;
const PAD = 52;
// Zoom cap so short hops don't fill the screen with two towns and no context.
const MAX_SCALE = 340;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const LAND = feature(land110 as any, (land110 as any).objects.land);

// Top-view airliner silhouette pointing right (rotated to the bearing).
const PLANE_PATH =
  "M12.6 0 L8.8 1.5 3.2 1.6 -0.9 9.4 -3.9 9.4 -1.6 1.7 -7 1.9 -8.9 4.8 -10.6 4.8 -9.5 1 -10.2 0 -9.5 -1 -10.6 -4.8 -8.9 -4.8 -7 -1.9 -1.6 -1.7 -3.9 -9.4 -0.9 -9.4 3.2 -1.6 8.8 -1.5 Z";

type Props = {
  from: Airport;
  to: Airport;
  /** 0 at departure, 1 at landing */
  progress: number;
};

export default function SeatbackMap({ from, to, progress }: Props) {
  // Projection, land, and route only change when the route does.
  const geo = useMemo(() => {
    const a: [number, number] = [from.lon, from.lat];
    const b: [number, number] = [to.lon, to.lat];
    const interp = geoInterpolate(a, b);
    const mid = interp(0.5);

    // Rotate the world so the route midpoint faces the screen — long routes
    // never split at the antimeridian this way.
    const projection = geoNaturalEarth1().rotate([-mid[0], 0]);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const routeLine = { type: "LineString", coordinates: [a, b] } as any;
    projection.fitExtent(
      [
        [PAD, PAD],
        [W - PAD, H - PAD],
      ],
      routeLine,
    );
    if (projection.scale() > MAX_SCALE) {
      projection
        .scale(MAX_SCALE)
        .center([0, mid[1]])
        .translate([W / 2, H / 2]);
    }

    const path = geoPath(projection);
    return {
      interp,
      projection,
      path,
      land: path(LAND) ?? "",
      graticule: path(geoGraticule10()) ?? "",
      route: path(routeLine) ?? "",
      start: projection(a) ?? [0, 0],
      end: projection(b) ?? [0, 0],
    };
  }, [from, to]);

  // Where the plane is right now, and which way it's pointing (computed in
  // screen space so the projection's distortion is accounted for).
  const t = Math.min(Math.max(progress, 0.001), 0.999);
  const posLL = geo.interp(t);
  const pos = geo.projection(posLL) ?? [0, 0];
  const ahead = geo.projection(geo.interp(Math.min(t + 0.004, 1))) ?? pos;
  const angle = (Math.atan2(ahead[1] - pos[1], ahead[0] - pos[0]) * 180) / Math.PI;
  const flown =
    geo.path({
      type: "LineString",
      coordinates: [[from.lon, from.lat], posLL],
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any) ?? "";

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={styles.map}
      role="img"
      aria-label={`Flight position between ${from.code} and ${to.code}`}
    >
      <path d={geo.graticule} className={styles.graticule} />
      <path d={geo.land} className={styles.land} />
      <path d={geo.route} className={styles.routeRest} />
      <path d={flown} className={styles.routeFlown} />

      <circle cx={geo.start[0]} cy={geo.start[1]} r="3.4" className={styles.endpoint} />
      <text x={geo.start[0]} y={geo.start[1] - 11} className={styles.label} textAnchor="middle">
        {from.code}
      </text>

      <circle cx={geo.end[0]} cy={geo.end[1]} r="3.4" className={styles.endpoint} />
      <circle cx={geo.end[0]} cy={geo.end[1]} r="8.5" className={styles.pulse} />
      <text x={geo.end[0]} y={geo.end[1] - 13} className={styles.label} textAnchor="middle">
        {to.code}
      </text>

      <g
        className={styles.plane}
        transform={`translate(${pos[0]}, ${pos[1]}) rotate(${angle.toFixed(1)})`}
      >
        <path d={PLANE_PATH} />
      </g>
    </svg>
  );
}
