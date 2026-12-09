import Reveal from "./Reveal";
import styles from "./JourneyIntro.module.css";

/**
 * Threshold to the Wedding Walk (Stage 3). Only an introduction for now:
 * no chapters and no walking animation until the campaign footage is approved.
 */
export default function JourneyIntro() {
  return (
    <section id="journey" className={styles.section} aria-labelledby="journey-title">
      <Reveal className={styles.inner} threshold={0.35}>
        <span className={styles.thread} aria-hidden="true" />
        <h2 id="journey-title" className={styles.title}>
          <span className={styles.lineWrap}>
            <span className={styles.line}>Every step.</span>
          </span>
          <span className={styles.lineWrap}>
            <em className={styles.line}>A story.</em>
          </span>
        </h2>
        <p className={styles.sub}>Seven chapters. A lifetime of memories.</p>
        <span className={`${styles.thread} ${styles.threadLow}`} aria-hidden="true" />
      </Reveal>
    </section>
  );
}
