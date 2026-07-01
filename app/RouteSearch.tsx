"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { AIRPORTS, type Airport } from "./airports";
import { arrivalLocal, estimateMinutes, haversineKm, ticketBits } from "./flight";
import { useRoute } from "./route-context";
import styles from "./RouteSearch.module.css";

type Slot = "from" | "to";

// The two-tone cabin chime that plays when you board. Deliberately quiet —
// the only sound on the site.
function playChime() {
  try {
    const ctx = new AudioContext();
    const t = ctx.currentTime;
    const tone = (freq: number, at: number, dur: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, t + at);
      gain.gain.linearRampToValueAtTime(0.06, t + at + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + at + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t + at);
      osc.stop(t + at + dur + 0.05);
    };
    tone(830.6, 0, 0.9); // "bing"
    tone(622.3, 0.32, 1.2); // "bong"
  } catch {
    // no audio available — the flight leaves anyway
  }
}

const PLANE = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M2 21 23 12 2 3l0 7 15 2-15 2z" />
  </svg>
);

const PLANE_LARGE = (
  <svg width="38" height="38" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M2 21 23 12 2 3l0 7 15 2-15 2z" />
  </svg>
);

export default function RouteSearch() {
  const router = useRouter();
  const { setRoute } = useRoute();
  const [picked, setPicked] = useState<Record<Slot, Airport | null>>({
    from: null,
    to: null,
  });
  const [text, setText] = useState<Record<Slot, string>>({ from: "", to: "" });
  const [open, setOpen] = useState<Slot | null>(null);
  const [active, setActive] = useState(0);
  const [boarding, setBoarding] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRefs = {
    from: useRef<HTMLInputElement>(null),
    to: useRef<HTMLInputElement>(null),
  };

  useEffect(() => {
    router.prefetch("/lock-in");
  }, [router]);

  // Publish the picked route so the globe can draw it.
  useEffect(() => {
    setRoute(
      picked.from && picked.to ? { from: picked.from, to: picked.to } : null,
    );
  }, [picked, setRoute]);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const suggestions = useMemo(() => {
    if (!open) return [];
    const q = text[open].trim().toLowerCase();
    const other = picked[open === "from" ? "to" : "from"];
    return AIRPORTS.filter((a) => {
      if (a.code === other?.code) return false;
      if (!q) return true;
      return (
        a.code.toLowerCase().startsWith(q) ||
        a.city.toLowerCase().includes(q) ||
        a.name.toLowerCase().includes(q) ||
        a.country.toLowerCase().includes(q)
      );
    }).slice(0, 7);
  }, [open, text, picked]);

  const pick = (slot: Slot, airport: Airport) => {
    setPicked((p) => ({ ...p, [slot]: airport }));
    setText((t) => ({ ...t, [slot]: `${airport.city} ${airport.code}` }));
    setOpen(null);
    if (slot === "from" && !picked.to) inputRefs.to.current?.focus();
  };

  const randomize = () => {
    const i = Math.floor(Math.random() * AIRPORTS.length);
    let j = Math.floor(Math.random() * (AIRPORTS.length - 1));
    if (j >= i) j += 1;
    const from = AIRPORTS[i];
    const to = AIRPORTS[j];
    setPicked({ from, to });
    setText({ from: `${from.city} ${from.code}`, to: `${to.city} ${to.code}` });
    setOpen(null);
  };

  const onKeyDown = (slot: Slot, e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (open !== slot) setOpen(slot);
      else setActive((a) => Math.min(a + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      if (open === slot && suggestions[active]) {
        e.preventDefault();
        pick(slot, suggestions[active]);
      }
    } else if (e.key === "Escape") {
      setOpen(null);
    }
  };

  const route = useMemo(() => {
    if (!picked.from || !picked.to) return null;
    const km = haversineKm(picked.from, picked.to);
    const minutes = estimateMinutes(km);
    return {
      from: picked.from,
      to: picked.to,
      km: Math.round(km),
      h: Math.floor(minutes / 60),
      m: minutes % 60,
      lands: arrivalLocal(picked.to, minutes),
      ...ticketBits(picked.from.code, picked.to.code),
    };
  }, [picked]);

  const board = () => {
    if (!route || boarding) return;
    const dest =
      `/lock-in?from=${route.from.code}&to=${route.to.code}` as Route;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    playChime();
    if (reduceMotion) {
      router.push(dest);
      return;
    }
    setBoarding(true);
    window.setTimeout(() => router.push(dest), 1550);
  };

  const fields: { slot: Slot; eyebrow: string; placeholder: string; label: string }[] = [
    { slot: "from", eyebrow: "Current", placeholder: "Where are you now?", label: "Current airport" },
    { slot: "to", eyebrow: "Going", placeholder: "Where to?", label: "Destination airport" },
  ];

  return (
    <div className={styles.wrap} ref={rootRef}>
      <div className={styles.route} role="search">
        {fields.map(({ slot, eyebrow, placeholder, label }, idx) => (
          <div key={slot} className={styles.field}>
            {idx === 1 && (
              <span className={styles.path} aria-hidden="true">
                {PLANE}
              </span>
            )}
            <label className={styles.eyebrow} htmlFor={`airport-${slot}`}>
              {eyebrow}
            </label>
            <input
              ref={inputRefs[slot]}
              id={`airport-${slot}`}
              className={styles.input}
              type="text"
              role="combobox"
              aria-label={label}
              aria-expanded={open === slot}
              aria-autocomplete="list"
              autoComplete="off"
              spellCheck={false}
              placeholder={placeholder}
              value={text[slot]}
              onFocus={() => {
                setOpen(slot);
                setActive(0);
              }}
              onChange={(e) => {
                setText((t) => ({ ...t, [slot]: e.target.value }));
                setPicked((p) => ({ ...p, [slot]: null }));
                setOpen(slot);
                setActive(0);
              }}
              onKeyDown={(e) => onKeyDown(slot, e)}
            />
            {open === slot && suggestions.length > 0 && (
              <ul className={styles.list} role="listbox">
                {suggestions.map((a, i) => (
                  <li key={a.code}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={i === active}
                      className={`${styles.opt} ${i === active ? styles.optActive : ""}`}
                      onMouseDown={(e) => e.preventDefault()}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => pick(slot, a)}
                    >
                      <span className={styles.optCode}>{a.code}</span>
                      <span className={styles.optCity}>{a.city}</span>
                      <span className={styles.optName}>{a.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      <button type="button" className={styles.shuffle} onClick={randomize}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M16 3h5v5M21 3l-7 7M8 21H3v-5M3 21l7-7M16 21h5v-5M21 21l-6.5-6.5M8 3H3v5M3 3l6.5 6.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Random route
      </button>

      {route && (
        <div className={styles.ticket}>
          <div className={styles.ticketMain}>
            <span className={styles.ticketBrand}>
              Airkoba Air &middot; Boarding pass
            </span>
            <span className={styles.ticketCodes}>
              {route.from.code}
              <span className={styles.ticketPlane}>{PLANE}</span>
              {route.to.code}
              <span className={styles.ticketKm}>
                {route.km.toLocaleString("en-US")} km
              </span>
            </span>
            <span className={styles.ticketTime}>
              {route.h}h {String(route.m).padStart(2, "0")}m
            </span>
            <span className={styles.ticketLabel}>estimated flight time</span>
            <span className={styles.ticketMeta}>
              Flight {route.flight} &middot; Seat {route.seat} &middot; Gate{" "}
              {route.gate}
            </span>
            {route.lands && (
              <span className={styles.ticketLands}>
                Departs now &middot; Lands {route.lands} local
              </span>
            )}
          </div>
          <div className={styles.ticketStub}>
            <button type="button" className={styles.board} onClick={board}>
              Board
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 12h13M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <span className={styles.barcode} aria-hidden="true" />
          </div>
        </div>
      )}

      {boarding && route && (
        <div className={styles.takeoff} role="status">
          <div className={styles.runway}>
            <span className={styles.takeoffPlane}>{PLANE_LARGE}</span>
          </div>
          <span className={styles.wheelsUp}>
            Wheels up &middot; {route.from.code}
            <span className={styles.wheelsPlane}>{PLANE}</span>
            {route.to.code}
          </span>
        </div>
      )}
    </div>
  );
}
