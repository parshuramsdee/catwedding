import { getImageProps } from "next/image";
import ArrowUpRight from "./ArrowUpRight";
import styles from "./Hero.module.css";

/* Hero image set: HERO_V3_CINEMATIC_ROMANCE (approved), separate landscape and portrait compositions. */
const IMAGES = {
  landscape: { src: "/media/hero-v3-desktop.jpg", width: 3200, height: 1786 },
  portrait: { src: "/media/hero-v3-mobile.jpg", width: 1800, height: 3225 },
};
const ALT =
  "A bride in a dusty-rose lehenga walks through a sandstone palace colonnade towards a floral wedding arch and guests gathered in golden light.";

/**
 * Hero (V3, "cinematic romance"): dark architectural photograph, ivory editorial
 * type on the shaded left, a very slow camera push. Imagery is generated concept art.
 */
export default function Hero() {
  const common = { alt: ALT, sizes: "100vw", quality: 80 };
  const {
    props: { srcSet: landscape },
  } = getImageProps({ ...common, ...IMAGES.landscape });
  const {
    props: { srcSet: portrait, ...img },
  } = getImageProps({ ...common, ...IMAGES.portrait, preload: true });

  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.media}>
        <picture>
          <source media="(min-aspect-ratio: 1/1)" srcSet={landscape} />
          <source media="(max-aspect-ratio: 1/1)" srcSet={portrait} />
          {/* eslint-disable-next-line jsx-a11y/alt-text -- alt is spread from getImageProps */}
          <img {...img} className={styles.photo} fetchPriority="high" />
        </picture>
      </div>
      <div className={styles.shade} aria-hidden="true" />

      <div className={styles.copy}>
        <p className={`eyebrow ${styles.eyebrow}`}>The art of celebration</p>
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
          <a className={styles.primary} href="#journey">
            Explore Our World
            <ArrowUpRight />
          </a>
          <a className={`text-link ${styles.secondary}`} href="#consultation">
            Private Consultation
          </a>
        </div>
      </div>

      <p className={styles.credit}>Concept imagery</p>
      <a className={styles.cue} href="#story">
        <span className={styles.cueText}>Scroll to begin your journey</span>
        <span className={styles.cueLine} aria-hidden="true" />
        <svg className={styles.cueArrow} viewBox="0 0 10 6" aria-hidden="true">
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      </a>
    </section>
  );
}
