import { getImageProps } from "next/image";
import styles from "./Hero.module.css";

const ALT =
  "A bride in an ivory lehenga stands, seen from behind, in a sandstone palace colonnade as morning light pours in from the courtyard.";

/**
 * Hero: art-directed palace photograph (separate desktop and mobile crops),
 * a very slow camera push, a masked headline reveal and the two calls to action.
 * Imagery is AI-generated concept art — labelled on the page.
 */
export default function Hero() {
  const common = { alt: ALT, sizes: "100vw", quality: 80 };
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: "/media/hero-desktop.jpg", width: 3200, height: 1786 });
  const {
    props: { srcSet: mobile, ...img },
  } = getImageProps({
    ...common,
    src: "/media/hero-mobile.jpg",
    width: 1800,
    height: 3225,
    preload: true,
  });

  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.media}>
        <picture>
          <source media="(min-aspect-ratio: 1/1)" srcSet={desktop} />
          <source media="(max-aspect-ratio: 1/1)" srcSet={mobile} />
          {/* eslint-disable-next-line jsx-a11y/alt-text -- alt is spread from getImageProps */}
          <img {...img} className={styles.photo} fetchPriority="high" />
        </picture>
      </div>
      <div className={styles.shade} aria-hidden="true" />

      <div className={styles.copy}>
        <h1 id="hero-title" className={styles.title}>
          <span className={styles.line}>
            <span>Every love story</span>
          </span>
          <span className={styles.line}>
            <em>deserves a world.</em>
          </span>
        </h1>
        <p className={styles.lede}>
          Bespoke weddings. Extraordinary experiences. Impeccably orchestrated.
        </p>
        <div className={styles.actions}>
          <a className={styles.primary} href="#story">
            Explore Our World
          </a>
          <a className={styles.secondary} href="#consultation">
            Private Consultation
          </a>
        </div>
      </div>

      <p className={styles.credit}>Concept imagery</p>
      <a className={styles.cue} href="#story" aria-label="Scroll to our story">
        <span aria-hidden="true" />
      </a>
    </section>
  );
}
