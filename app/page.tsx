import Globe from "./Globe";
import RouteSearch from "./RouteSearch";
import StudyingCount from "./StudyingCount";
import { RouteProvider } from "./route-context";
import styles from "./page.module.css";

export default function Home() {
  return (
    <RouteProvider>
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
            Board a virtual flight and lock in for the whole ride, the flight
            time is your study session, no getting off until you land
          </p>

          <RouteSearch />
        </section>
      </main>
    </RouteProvider>
  );
}
