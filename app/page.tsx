import Link from "next/link";
import Globe from "./Globe";
import StudyingCount from "./StudyingCount";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <div className={styles.aurora} aria-hidden="true" />
      <div className={styles.globeWrap} aria-hidden="true">
        <Globe />
      </div>
      <div className={styles.scrim} aria-hidden="true" />

      <header className={styles.topbar}>
        <span className={styles.wordmark}>
          Air<span className={styles.wordmarkAccent}>koba</span>
        </span>
        <StudyingCount />
      </header>

      <section className={styles.hero}>
        <h1 className={styles.headline}>
          Study your way to
          <br />
          <em className={styles.emph}>cloud nine</em>
        </h1>

        <p className={styles.support}>
          Airkoba is where focus goes global, thousands of students are locked
          in right now, grab a seat and go quiet with them
        </p>

        <Link href="/lock-in" className={styles.cta}>
          <span className={styles.ctaLabel}>Let&rsquo;s lock in</span>
          <svg
            className={styles.ctaArrow}
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 12h13M13 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </section>
    </main>
  );
}
