"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";

// A gently drifting live count. It's a stand-in until Supabase feeds a real
// number of active sessions — the drift just keeps the page feeling awake.
const SEED = 24817;

export default function StudyingCount() {
  const [count, setCount] = useState(SEED);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    const id = setInterval(() => {
      setCount((c) => {
        const drift = Math.floor(Math.random() * 15) - 6; // mostly up, a little down
        return Math.max(SEED - 200, c + drift);
      });
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={styles.pill}>
      <span className={styles.pulse} aria-hidden="true" />
      <span className={styles.pillNum}>{count.toLocaleString("en-US")}</span>
      <span className={styles.pillLabel}>locked in now</span>
    </span>
  );
}
