"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AIRPORTS } from "../airports";
import { estimateMinutes, haversineKm, ticketBits } from "../flight";
import SeatbackMap from "./SeatbackMap";
import styles from "./page.module.css";

function two(n: number) {
  return String(n).padStart(2, "0");
}

// smoothstep — eases the climb and descent phases
function ease(x: number) {
  const c = Math.min(Math.max(x, 0), 1);
  return c * c * (3 - 2 * c);
}

export default function Cabin() {
  const params = useSearchParams();

  const flight = useMemo(() => {
    const from = AIRPORTS.find(
      (a) => a.code === (params.get("from") || "").toUpperCase(),
    );
    const to = AIRPORTS.find(
      (a) => a.code === (params.get("to") || "").toUpperCase(),
    );
    if (!from || !to || from.code === to.code) return null;
    const km = haversineKm(from, to);
    const minutes = estimateMinutes(km);
    return { from, to, km, minutes, ...ticketBits(from.code, to.code) };
  }, [params]);

  const [departed] = useState(() => Date.now());
  const [now, setNow] = useState(departed);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!flight) {
    return (
      <main className={styles.cabin}>
        <p className={styles.bigline}>No boarding pass</p>
        <p className={styles.note}>
          Head back to the gate and pick a route first
        </p>
        <Link href="/" className={styles.deplane}>
          &larr; Back to the gate
        </Link>
      </main>
    );
  }

  const totalMs = flight.minutes * 60000;
  const elapsedMs = Math.min(now - departed, totalMs);
  const remainingMs = totalMs - elapsedMs;
  const landed = remainingMs <= 0;
  const progress = elapsedMs / totalMs;
  const rh = Math.floor(remainingMs / 3600000);
  const rm = Math.floor((remainingMs % 3600000) / 60000);
  const rs = Math.floor((remainingMs % 60000) / 1000);

  // Climb out, cruise, descend — the seatback numbers follow the phase of
  // flight instead of sitting frozen at cruise the whole way.
  const climbMs = Math.min(20 * 60000, totalMs * 0.15);
  const descentMs = Math.min(25 * 60000, totalMs * 0.2);
  const phase = landed
    ? 0
    : Math.min(ease(elapsedMs / climbMs), ease(remainingMs / descentMs));
  const wobble = Math.sin(now / 45000);
  const speed = Math.round((phase * (870 + 18 * wobble)) / 5) * 5;
  const altitude = Math.round((phase * (36000 + 900 * wobble)) / 100) * 100;
  const togo = Math.max(0, Math.round(flight.km * (remainingMs / totalMs)));

  let localTime = "";
  try {
    localTime = new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: flight.to.tz,
    }).format(new Date(now));
  } catch {
    // unknown timezone — drop the stat rather than the flight
  }

  return (
    <main className={styles.cabin}>
      <header className={styles.cabinTop}>
        <span className={styles.mark}>
          Air<span className={styles.markAccent}>koba</span>
        </span>
        <span className={styles.flightNo}>
          Flight {flight.flight} &middot; Seat {flight.seat}
        </span>
      </header>

      <p className={styles.routeTitle}>
        {flight.from.city}
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M2 21 23 12 2 3l0 7 15 2-15 2z" />
        </svg>
        {flight.to.city}
      </p>

      <div className={styles.screen}>
        <div className={styles.mapWrap}>
          <SeatbackMap
            from={flight.from}
            to={flight.to}
            progress={landed ? 1 : progress}
          />
        </div>

        <div className={styles.stats}>
          <div className={`${styles.stat} ${styles.statHero}`}>
            <span className={styles.statValue} role="timer">
              {landed ? (
                "Wheels down"
              ) : (
                <>
                  {rh}h {two(rm)}m{" "}
                  <span className={styles.seconds}>{two(rs)}s</span>
                </>
              )}
            </span>
            <span className={styles.statLabel}>
              {landed ? `landed in ${flight.to.city}` : "to landing"}
            </span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>
              {togo.toLocaleString("en-US")} km
            </span>
            <span className={styles.statLabel}>to go</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{speed} km/h</span>
            <span className={styles.statLabel}>ground speed</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>
              {altitude.toLocaleString("en-US")} ft
            </span>
            <span className={styles.statLabel}>altitude</span>
          </div>
          {localTime && (
            <div className={styles.stat}>
              <span className={styles.statValue}>{localTime}</span>
              <span className={styles.statLabel}>{flight.to.city} time</span>
            </div>
          )}
        </div>
      </div>

      <p className={styles.soon}>your tray-table study tools land here soon</p>

      <Link href="/" className={styles.deplane}>
        &larr; Deplane early
      </Link>
    </main>
  );
}
