"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AIRPORTS } from "../airports";
import { arrivalLocal, estimateMinutes, haversineKm, ticketBits } from "../flight";
import styles from "./page.module.css";

const PLANE = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M2 21 23 12 2 3l0 7 15 2-15 2z" />
  </svg>
);

function two(n: number) {
  return String(n).padStart(2, "0");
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
    return {
      from,
      to,
      minutes,
      lands: arrivalLocal(to, minutes),
      ...ticketBits(from.code, to.code),
    };
  }, [params]);

  const [departed] = useState(() => Date.now());
  const [now, setNow] = useState(departed);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const sky = (
    <div className={styles.window}>
      <div className={styles.pane}>
        <span className={`${styles.cloud} ${styles.cloudA}`} />
        <span className={`${styles.cloud} ${styles.cloudB}`} />
        <span className={`${styles.cloud} ${styles.cloudC}`} />
      </div>
    </div>
  );

  if (!flight) {
    return (
      <main className={styles.cabin}>
        {sky}
        <p className={styles.clock}>No boarding pass</p>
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
  const pct = (elapsedMs / totalMs) * 100;
  const rh = Math.floor(remainingMs / 3600000);
  const rm = Math.floor((remainingMs % 3600000) / 60000);
  const rs = Math.floor((remainingMs % 60000) / 1000);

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

      {sky}

      <div className={styles.strip} aria-hidden="true">
        <span className={styles.stripCode}>{flight.from.code}</span>
        <span className={styles.stripTrack}>
          <span
            className={styles.stripPlane}
            style={{ left: `${Math.min(pct, 97)}%` }}
          >
            {PLANE}
          </span>
        </span>
        <span className={styles.stripCode}>{flight.to.code}</span>
      </div>

      {landed ? (
        <>
          <p className={styles.clock}>Wheels down</p>
          <p className={styles.note}>
            You landed in {flight.to.city}, nice flight
          </p>
        </>
      ) : (
        <>
          <p className={styles.clock} role="timer">
            {rh}h {two(rm)}m <span className={styles.seconds}>{two(rs)}s</span>
          </p>
          <p className={styles.note}>
            until landing{flight.lands ? ` · ${flight.lands} local in ${flight.to.city}` : ""}
          </p>
        </>
      )}

      <p className={styles.soon}>your tray-table study tools land here soon</p>

      <Link href="/" className={styles.deplane}>
        &larr; Deplane early
      </Link>
    </main>
  );
}
