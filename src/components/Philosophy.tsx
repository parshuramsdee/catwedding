import Image from "next/image";
import Reveal from "./Reveal";
import styles from "./Philosophy.module.css";

/**
 * Brand philosophy: the quiet ivory beat between the hero and the Wedding Walk.
 * Copy is proposed brand copy, pending client approval.
 */
export default function Philosophy() {
  return (
    <section id="story" className={styles.section} aria-labelledby="story-title">
      <Reveal as="h2" className={styles.headline}>
        <span id="story-title" className={styles.lineWrap}>
          <span className={styles.line}>No two love stories are alike.</span>
        </span>
        <span className={styles.lineWrap}>
          <em className={styles.line}>Neither should their weddings be.</em>
        </span>
      </Reveal>

      <Reveal className={styles.copy}>
        <p className={styles.kicker}>Our story</p>
        <p>
          Every extraordinary celebration begins with understanding the people behind it. At
          Catapult Weddings, we bring together imagination, craftsmanship and meticulous planning
          to create celebrations that feel unmistakably yours.
        </p>
      </Reveal>

      <Reveal as="figure" className={styles.portrait} threshold={0.1}>
        <div className={styles.frame}>
          <Image
            src="/media/philosophy-portrait.jpg"
            alt="The bride in profile beside a carved sandstone pillar, her sheer ivory dupatta edged in antique gold."
            width={1792}
            height={2400}
            sizes="(max-width: 760px) 100vw, 42vw"
            quality={80}
            className={styles.img}
          />
        </div>
        <figcaption className={styles.caption}>Concept imagery</figcaption>
      </Reveal>

      <Reveal as="figure" className={styles.detail} threshold={0.1}>
        <div className={styles.frame}>
          <Image
            src="/media/philosophy-detail.jpg"
            alt=""
            width={1856}
            height={2304}
            sizes="(max-width: 760px) 60vw, 22vw"
            quality={80}
            className={styles.img}
          />
        </div>
      </Reveal>
    </section>
  );
}
