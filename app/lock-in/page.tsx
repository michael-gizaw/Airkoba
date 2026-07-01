import Link from "next/link";
import styles from "./page.module.css";

// Intentionally blank for now — this is where the focus room / study space
// will live. Kept on-brand so the transition from the landing page is quiet.
export default function LockIn() {
  return (
    <main className={styles.room}>
      <span className={styles.mark}>
        Air<span className={styles.accent}>koba</span>
      </span>

      <p className={styles.note}>You&rsquo;re in, your focus space lands here soon</p>

      <Link href="/" className={styles.back}>
        &larr; Back
      </Link>
    </main>
  );
}
